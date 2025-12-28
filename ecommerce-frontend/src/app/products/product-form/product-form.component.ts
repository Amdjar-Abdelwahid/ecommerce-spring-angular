import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../product.service';
import { CategoryService } from '../../categories/category.service';
import { Product } from '../../models/Product';
import { Category } from '../../models/Category';

@Component({
    selector: 'app-product-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './product-form.component.html',
    styleUrls: ['./product-form.component.css']
})
export class ProductFormComponent implements OnInit {
    productForm: FormGroup;
    categories: Category[] = [];
    isEditMode = false;
    productId?: number;

    constructor(
        private fb: FormBuilder,
        private productService: ProductService,
        private categoryService: CategoryService,
        private router: Router,
        private route: ActivatedRoute
    ) {
        this.productForm = this.fb.group({
            name: ['', Validators.required],
            price: ['', [Validators.required, Validators.min(0)]],
            stock: ['', [Validators.required, Validators.min(0)]],
            categoryId: ['', Validators.required]
        });
    }

    ngOnInit(): void {
        this.loadCategories();

        this.route.params.subscribe(params => {
            if (params['id']) {
                this.isEditMode = true;
                this.productId = +params['id'];
                this.loadProduct(this.productId);
            }
        });
    }

    loadCategories(): void {
        this.categoryService.list().subscribe({
            next: (data) => {
                this.categories = data;
            },
            error: (error) => {
                console.error('Error loading categories:', error);
                alert('Erreur lors du chargement des catégories');
            }
        });
    }

    loadProduct(id: number): void {
        this.productService.get(id).subscribe({
            next: (product) => {
                this.productForm.patchValue({
                    name: product.name,
                    price: product.price,
                    stock: product.stock,
                    categoryId: product.category?.id
                });
            },
            error: (error) => {
                console.error('Error loading product:', error);
                alert('Erreur lors du chargement du produit');
            }
        });
    }

    onSubmit(): void {
        if (this.productForm.valid) {
            const formValue = this.productForm.value;
            const product: Product = {
                name: formValue.name,
                price: formValue.price,
                stock: formValue.stock,
                category: {
                    id: formValue.categoryId
                }
            };

            if (this.isEditMode && this.productId) {
                this.productService.update(this.productId, product).subscribe({
                    next: () => {
                        alert('Produit modifié avec succès');
                        this.router.navigate(['/products']);
                    },
                    error: (error) => {
                        console.error('Error updating product:', error);
                        alert('Erreur lors de la modification du produit');
                    }
                });
            } else {
                this.productService.create(product).subscribe({
                    next: () => {
                        alert('Produit créé avec succès');
                        this.router.navigate(['/products']);
                    },
                    error: (error) => {
                        console.error('Error creating product:', error);
                        alert('Erreur lors de la création du produit');
                    }
                });
            }
        }
    }

    cancel(): void {
        this.router.navigate(['/products']);
    }
}
