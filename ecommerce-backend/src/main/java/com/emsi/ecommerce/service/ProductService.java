package com.emsi.ecommerce.service;

import com.emsi.ecommerce.entity.CategoryEntity;
import com.emsi.ecommerce.entity.ProductEntity;
import com.emsi.ecommerce.repository.CategoryRepository;
import com.emsi.ecommerce.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProductService {

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private CategoryRepository categoryRepository;

    public ProductEntity create(ProductEntity p) {
        // Ensure category exists
        if (p.getCategory() != null && p.getCategory().getId() != null) {
            CategoryEntity category = categoryRepository.findById(p.getCategory().getId())
                    .orElseThrow(() -> new RuntimeException("Category not found"));
            p.setCategory(category);
        }
        return productRepository.save(p);
    }

    public ProductEntity update(Long id, ProductEntity p) {
        Optional<ProductEntity> existing = productRepository.findById(id);
        if (existing.isPresent()) {
            ProductEntity product = existing.get();
            product.setName(p.getName());
            product.setPrice(p.getPrice());
            product.setStock(p.getStock());

            // Update category if provided
            if (p.getCategory() != null && p.getCategory().getId() != null) {
                CategoryEntity category = categoryRepository.findById(p.getCategory().getId())
                        .orElseThrow(() -> new RuntimeException("Category not found"));
                product.setCategory(category);
            }

            return productRepository.save(product);
        }
        throw new RuntimeException("Product not found with id: " + id);
    }

    public void delete(Long id) {
        if (!productRepository.existsById(id)) {
            throw new RuntimeException("Product not found with id: " + id);
        }
        productRepository.deleteById(id);
    }

    public ProductEntity get(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + id));
    }

    public List<ProductEntity> list() {
        return productRepository.findAll();
    }

    public List<ProductEntity> listByCategory(Long categoryId) {
        return productRepository.findByCategoryId(categoryId);
    }
}
