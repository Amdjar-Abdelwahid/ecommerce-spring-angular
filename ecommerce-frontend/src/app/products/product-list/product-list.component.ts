import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { ProductService } from '../product.service';
import { Product } from '../../models/Product';

@Component({
    selector: 'app-product-list',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './product-list.component.html',
    styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
    products: Product[] = [];

    constructor(
        private productService: ProductService,
        private router: Router
    ) { }

    ngOnInit(): void {
        this.loadProducts();
    }

    loadProducts(): void {
        this.productService.list().subscribe({
            next: (data) => {
                this.products = data;
            },
            error: (error) => {
                console.error('Error loading products:', error);
                alert('Erreur lors du chargement des produits');
            }
        });
    }

    editProduct(id: number): void {
        this.router.navigate(['/products/edit', id]);
    }

    deleteProduct(id: number): void {
        if (confirm('Êtes-vous sûr de vouloir supprimer ce produit?')) {
            this.productService.delete(id).subscribe({
                next: () => {
                    this.loadProducts();
                },
                error: (error) => {
                    console.error('Error deleting product:', error);
                    alert('Erreur lors de la suppression du produit');
                }
            });
        }
    }

    addProduct(): void {
        this.router.navigate(['/products/add']);
    }

    formatPrice(price: number): string {
        return price.toFixed(2) + ' MAD';
    }
}
