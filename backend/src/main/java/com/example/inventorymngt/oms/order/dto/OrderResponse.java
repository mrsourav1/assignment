package com.example.inventorymngt.oms.order.dto;

import com.example.inventorymngt.oms.order.entity.OrderEntity;
import com.example.inventorymngt.oms.order.entity.OrderStatus;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class OrderResponse {
    private Long id;
    private OrderStatus status;
    private Long userId;
    private Long productId;
    private String productName;
    private Integer quantity;
    private BigDecimal unitPrice;
    private BigDecimal totalAmount;
    private LocalDateTime placedAt;

    public static OrderResponse from(OrderEntity order) {
        OrderResponse response = new OrderResponse();
        response.id = order.getId();
        response.status = order.getStatus();
        response.userId = order.getUserId();
        response.productId = order.getProductId();
        response.productName = order.getProductName();
        response.quantity = order.getQuantity();
        response.unitPrice = order.getUnitPrice();
        response.totalAmount = order.getTotalAmount();
        response.placedAt = order.getPlacedAt();
        return response;
    }

    public Long getId() { return id; }
    public OrderStatus getStatus() { return status; }
    public Long getUserId() { return userId; }
    public Long getProductId() { return productId; }
    public String getProductName() { return productName; }
    public Integer getQuantity() { return quantity; }
    public BigDecimal getUnitPrice() { return unitPrice; }
    public BigDecimal getTotalAmount() { return totalAmount; }
    public LocalDateTime getPlacedAt() { return placedAt; }
}
