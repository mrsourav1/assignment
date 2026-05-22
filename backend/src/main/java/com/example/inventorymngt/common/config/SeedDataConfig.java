package com.example.inventorymngt.common.config;

import com.example.inventorymngt.ims.product.entity.ProductCategory;
import com.example.inventorymngt.ims.product.entity.ProductEntitiy;
import com.example.inventorymngt.ims.product.repository.ProductRepo;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.math.BigDecimal;
import java.util.List;

@Configuration
public class SeedDataConfig {

    @Bean
    CommandLineRunner seedProducts(ProductRepo productRepo) {
        return args -> {
            if (productRepo.count() > 0) {
                return;
            }

            List<ProductEntitiy> seedProducts = List.of(
                product("test1", ProductCategory.Electronics, "test1", "1000.00", 1000),
                product("test2", ProductCategory.Clothing, "test2", "1000.00", 1000),
                product("test3", ProductCategory.Electronics, "test3", "1000.00", 1000),
                product("test4", ProductCategory.HomeAndGarden, "test4", "1000.00", 1000),
                product("test5", ProductCategory.Sports, "test5", "1000.00", 1000),
                product("test6", ProductCategory.Books, "test6", "1000.00", 0),
                product("test7", ProductCategory.Electronics, "test7", "1000.00", 0),
                product("test8", ProductCategory.Other, "test8", "500.00", 25),
                product("test9", ProductCategory.Clothing, "test9", "1200.00", 0),
                product("test10", ProductCategory.HomeAndGarden, "test10", "750.00", 60)
            );

            productRepo.saveAll(seedProducts);
        };
    }

    private ProductEntitiy product(String name, ProductCategory category, String description, String price, int stock) {
        ProductEntitiy p = new ProductEntitiy();
        p.setName(name);
        p.setCategory(category);
        p.setDescription(description);
        p.setPrice(new BigDecimal(price));
        p.setStock(stock);
        return p;
    }
}
