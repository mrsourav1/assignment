package com.example.inventorymngt.oms.store.controller;

import com.example.inventorymngt.common.api.PageResponse;
import com.example.inventorymngt.ims.product.service.ProductService;
import com.example.inventorymngt.oms.store.dto.StoreProductResponse;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/store/products")
public class StoreProductController {

    private final ProductService productService;

    public StoreProductController(ProductService productService) {
        this.productService = productService;
    }

    @GetMapping
    public PageResponse<StoreProductResponse> list(
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "10") int size
    ) {
        return PageResponse.from(
            productService.getProducts(page, size).map(StoreProductResponse::from)
        );
    }

    @GetMapping("/{id}")
    public StoreProductResponse get(@PathVariable Long id) {
        return StoreProductResponse.from(productService.getProduct(id));
    }
}
