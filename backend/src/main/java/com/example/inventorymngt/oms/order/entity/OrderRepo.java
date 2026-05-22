package com.example.inventorymngt.oms.order.entity;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface OrderRepo extends JpaRepository<OrderEntity, Long> {
    List<OrderEntity> findAllByOrderByIdDesc();
}
