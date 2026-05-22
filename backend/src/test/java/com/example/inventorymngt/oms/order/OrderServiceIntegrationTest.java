package com.example.inventorymngt.oms.order;

import com.example.inventorymngt.ims.product.entity.ProductEntitiy;
import com.example.inventorymngt.ims.product.entity.ProductCategory;
import com.example.inventorymngt.ims.product.repository.ProductRepo;
import com.example.inventorymngt.oms.order.dto.CreateOrderRequest;
import com.example.inventorymngt.oms.order.entity.OrderEntity;
import com.example.inventorymngt.oms.order.entity.OrderStatus;
import com.example.inventorymngt.oms.order.service.OrderService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.Callable;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
class OrderServiceIntegrationTest {

    @Autowired
    private OrderService orderService;

    @Autowired
    private ProductRepo productRepo;

    @BeforeEach
    void cleanup() {
        productRepo.deleteAll();
    }

    @Test
    void createOrderDeductsStockAndCapturesSnapshot() {
        ProductEntitiy product = createProduct("Phone", 5, new BigDecimal("199.99"));

        CreateOrderRequest request = new CreateOrderRequest();
        request.setUserId(1L);
        request.setProductId(product.getId());
        request.setQuantity(2);

        OrderEntity order = orderService.createOrder(request);
        ProductEntitiy updated = productRepo.findById(product.getId()).orElseThrow();

        assertEquals(OrderStatus.CREATED, order.getStatus());
        assertEquals("Phone", order.getProductName());
        assertEquals(new BigDecimal("399.98"), order.getTotalAmount());
        assertEquals(3, updated.getStock());
    }

    @Test
    void cannotOrderMoreThanAvailableStock() {
        ProductEntitiy product = createProduct("Book", 1, new BigDecimal("19.99"));

        CreateOrderRequest request = new CreateOrderRequest();
        request.setUserId(1L);
        request.setProductId(product.getId());
        request.setQuantity(2);

        IllegalStateException ex = assertThrows(IllegalStateException.class, () -> orderService.createOrder(request));
        assertTrue(ex.getMessage().contains("Insufficient stock"));
    }

    @Test
    void concurrentOrdersForSingleItemOnlyAllowOneSuccess() throws Exception {
        ProductEntitiy product = createProduct("Laptop", 1, new BigDecimal("999.99"));

        ExecutorService executor = Executors.newFixedThreadPool(2);
        Callable<Boolean> placeOrder = () -> {
            try {
                CreateOrderRequest request = new CreateOrderRequest();
                request.setUserId(1L);
                request.setProductId(product.getId());
                request.setQuantity(1);
                orderService.createOrder(request);
                return true;
            } catch (Exception ex) {
                return false;
            }
        };

        List<Future<Boolean>> futures = new ArrayList<>();
        futures.add(executor.submit(placeOrder));
        futures.add(executor.submit(placeOrder));

        int successCount = 0;
        for (Future<Boolean> future : futures) {
            if (future.get()) {
                successCount++;
            }
        }

        executor.shutdown();

        ProductEntitiy updated = productRepo.findById(product.getId()).orElseThrow();
        assertEquals(1, successCount);
        assertEquals(0, updated.getStock());
    }

    private ProductEntitiy createProduct(String name, int stock, BigDecimal price) {
        ProductEntitiy product = new ProductEntitiy();
        product.setName(name);
        product.setDescription("test");
        product.setCategory(ProductCategory.Electronics);
        product.setPrice(price);
        product.setStock(stock);
        return productRepo.save(product);
    }
}
