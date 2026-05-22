package com.example.inventorymngt.ims.product.service;

import com.example.inventorymngt.ims.product.entity.ProductEntitiy;
import com.example.inventorymngt.ims.product.repository.ProductRepo;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
public class ProductService {

    private final ProductRepo productRepo;

    public ProductService(ProductRepo productRepo) {
        this.productRepo = productRepo;
    }

    public List<ProductEntitiy> getProducts() {
        return productRepo.findAll();
    }

    public Page<ProductEntitiy> getProducts(int page, int size) {
        Pageable pageable = PageRequest.of(Math.max(page, 0), Math.min(Math.max(size, 1), 100));
        return productRepo.findAll(pageable);
    }

    public ProductEntitiy getProduct(Long id) {
        return productRepo.findById(id).orElseThrow(() -> new EntityNotFoundException("Product not found"));
    }

    @Transactional
    public ProductEntitiy addProduct(ProductEntitiy product) {
        validateProduct(product);
        product.setId(null);
        product.setStock(0);
        return productRepo.save(product);
    }

    @Transactional
    public ProductEntitiy updateProduct(Long id, ProductEntitiy product) {
        validateProduct(product);
        ProductEntitiy existing = getProduct(id);
        existing.setName(product.getName().trim());
        existing.setDescription(product.getDescription());
        existing.setCategory(product.getCategory());
        existing.setPrice(product.getPrice());
        return productRepo.save(existing);
    }

    @Transactional
    public void deleteProduct(Long id) {
        if (!productRepo.existsById(id)) {
            throw new EntityNotFoundException("Product not found");
        }
        productRepo.deleteById(id);
    }

    @Transactional
    public ProductEntitiy adjustStock(Long id, Integer amount) {
        if (amount == null) {
            throw new IllegalArgumentException("Stock adjustment amount is required");
        }

        ProductEntitiy product = getProduct(id);
        int next = product.getStock() + amount;
        if (next < 0) {
            throw new IllegalArgumentException("Stock cannot go below zero");
        }
        if (next > 999999) {
            throw new IllegalArgumentException("Stock cannot exceed 999999");
        }

        product.setStock(next);
        return productRepo.save(product);
    }

    private void validateProduct(ProductEntitiy product) {
        if (product.getName() == null || product.getName().trim().isEmpty() || product.getName().trim().length() > 255) {
            throw new IllegalArgumentException("Name is required and must be 1-255 characters");
        }

        if (product.getDescription() != null && product.getDescription().length() > 2000) {
            throw new IllegalArgumentException("Description must be <= 2000 characters");
        }

        if (product.getCategory() == null) {
            throw new IllegalArgumentException("Category is required and must be one of: Electronics, Clothing, HomeAndGarden, Sports, Books, Other");
        }

        BigDecimal price = product.getPrice();
        if (price == null) {
            throw new IllegalArgumentException("Price is required");
        }
        if (price.scale() > 2) {
            throw new IllegalArgumentException("Price must have at most two decimal places");
        }
        if (price.compareTo(BigDecimal.ZERO) < 0 || price.compareTo(new BigDecimal("99999.99")) > 0) {
            throw new IllegalArgumentException("Price must be between 0.00 and 99999.99");
        }
    }
}
