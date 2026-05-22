package com.example.inventorymngt.oms.store.dto;

import com.example.inventorymngt.ims.product.entity.ProductEntitiy;

import java.math.BigDecimal;

public class StoreProductResponse {
    private Long id;
    private String name;
    private String description;
    private String category;
    private BigDecimal price;
    private boolean inStock;

    public static StoreProductResponse from(ProductEntitiy product) {
        StoreProductResponse response = new StoreProductResponse();
        response.id = product.getId();
        response.name = product.getName();
        response.description = product.getDescription();
        response.category = product.getCategory() == null ? null : product.getCategory().name();
        response.price = product.getPrice();
        response.inStock = product.getStock() != null && product.getStock() > 0;
        return response;
    }

    public Long getId() { return id; }
    public String getName() { return name; }
    public String getDescription() { return description; }
    public String getCategory() { return category; }
    public BigDecimal getPrice() { return price; }
    public boolean isInStock() { return inStock; }
}
