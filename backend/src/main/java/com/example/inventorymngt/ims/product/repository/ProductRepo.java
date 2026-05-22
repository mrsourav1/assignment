package com.example.inventorymngt.ims.product.repository;

import com.example.inventorymngt.ims.product.entity.ProductEntitiy;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface ProductRepo extends JpaRepository<ProductEntitiy, Long> {

    @Modifying
    @Query("update ProductEntitiy p set p.stock = p.stock - :quantity where p.id = :productId and p.stock >= :quantity")
    int deductStockIfAvailable(@Param("productId") Long productId, @Param("quantity") int quantity);
}
