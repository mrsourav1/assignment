package com.example.inventorymngt.oms.order.service;

import com.example.inventorymngt.ims.product.entity.ProductEntitiy;
import com.example.inventorymngt.ims.product.repository.ProductRepo;
import com.example.inventorymngt.oms.order.dto.CreateOrderRequest;
import com.example.inventorymngt.oms.order.entity.OrderEntity;
import com.example.inventorymngt.oms.order.entity.OrderRepo;
import com.example.inventorymngt.oms.order.entity.OrderStatus;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;

@Service
public class OrderService {

    private final OrderRepo orderRepo;
    private final ProductRepo productRepo;

    public OrderService(OrderRepo orderRepo, ProductRepo productRepo) {
        this.orderRepo = orderRepo;
        this.productRepo = productRepo;
    }

    public List<OrderEntity> getOrders() {
        return orderRepo.findAllByOrderByIdDesc();
    }

    public Page<OrderEntity> getOrders(int page, int size) {
        Pageable pageable = PageRequest.of(Math.max(page, 0), Math.min(Math.max(size, 1), 100), Sort.by(Sort.Direction.DESC, "id"));
        return orderRepo.findAll(pageable);
    }

    public OrderEntity getOrder(Long id) {
        return orderRepo.findById(id).orElseThrow(() -> new EntityNotFoundException("Order not found"));
    }

    @Transactional
    public OrderEntity createOrder(CreateOrderRequest request) {
        validateCreateRequest(request);

        ProductEntitiy product = productRepo.findById(request.getProductId())
            .orElseThrow(() -> new EntityNotFoundException("Product not found"));

        int updated = productRepo.deductStockIfAvailable(product.getId(), request.getQuantity());
        if (updated == 0) {
            throw new IllegalStateException("Insufficient stock for requested quantity");
        }

        OrderEntity order = new OrderEntity();
        order.setStatus(OrderStatus.CREATED);
        order.setUserId(request.getUserId());
        order.setProductId(product.getId());
        order.setProductName(product.getName());
        order.setQuantity(request.getQuantity());
        order.setUnitPrice(product.getPrice().setScale(2, RoundingMode.HALF_UP));
        order.setTotalAmount(
            product.getPrice()
                .multiply(BigDecimal.valueOf(request.getQuantity()))
                .setScale(2, RoundingMode.HALF_UP)
        );

        return orderRepo.save(order);
    }

    @Transactional
    public OrderEntity cancelOrder(Long id) {
        OrderEntity order = getOrder(id);

        if (order.getStatus() != OrderStatus.CREATED) {
            throw new IllegalStateException("Only CREATED orders can be cancelled");
        }

        ProductEntitiy product = productRepo.findById(order.getProductId())
            .orElseThrow(() -> new IllegalStateException("Cannot cancel order because referenced product no longer exists"));

        int restored = product.getStock() + order.getQuantity();
        if (restored > 999999) {
            throw new IllegalStateException("Stock restore would exceed inventory limit");
        }

        product.setStock(restored);
        productRepo.save(product);

        order.setStatus(OrderStatus.CANCELLED);
        return orderRepo.save(order);
    }

    private void validateCreateRequest(CreateOrderRequest request) {
        if (request.getUserId() == null || request.getUserId() <= 0) {
            throw new IllegalArgumentException("userId is required and must be positive");
        }
        if (request.getProductId() == null || request.getProductId() <= 0) {
            throw new IllegalArgumentException("productId is required and must be positive");
        }
        if (request.getQuantity() == null || request.getQuantity() < 1 || request.getQuantity() > 999) {
            throw new IllegalArgumentException("quantity must be between 1 and 999");
        }
    }
}
