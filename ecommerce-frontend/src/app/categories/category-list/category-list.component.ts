import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { CategoryService } from '../category.service';
import { Category } from '../../models/Category';

@Component({
    selector: 'app-category-list',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './category-list.component.html',
    styleUrls: ['./category-list.component.css']
})
export class CategoryListComponent implements OnInit {
    categories: Category[] = [];

    constructor(
        private categoryService: CategoryService,
        private router: Router
    ) { }

    ngOnInit(): void {
        this.loadCategories();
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

    editCategory(id: number): void {
        this.router.navigate(['/categories/edit', id]);
    }

    deleteCategory(id: number): void {
        if (confirm('Êtes-vous sûr de vouloir supprimer cette catégorie?')) {
            this.categoryService.delete(id).subscribe({
                next: () => {
                    this.loadCategories();
                },
                error: (error) => {
                    console.error('Error deleting category:', error);
                    alert('Erreur lors de la suppression de la catégorie');
                }
            });
        }
    }

    addCategory(): void {
        this.router.navigate(['/categories/add']);
    }
}
