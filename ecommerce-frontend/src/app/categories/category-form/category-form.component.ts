import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CategoryService } from '../category.service';
import { Category } from '../../models/Category';

@Component({
    selector: 'app-category-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './category-form.component.html',
    styleUrls: ['./category-form.component.css']
})
export class CategoryFormComponent implements OnInit {
    categoryForm: FormGroup;
    isEditMode = false;
    categoryId?: number;

    constructor(
        private fb: FormBuilder,
        private categoryService: CategoryService,
        private router: Router,
        private route: ActivatedRoute
    ) {
        this.categoryForm = this.fb.group({
            name: ['', Validators.required],
            description: ['']
        });
    }

    ngOnInit(): void {
        this.route.params.subscribe(params => {
            if (params['id']) {
                this.isEditMode = true;
                this.categoryId = +params['id'];
                this.loadCategory(this.categoryId);
            }
        });
    }

    loadCategory(id: number): void {
        this.categoryService.get(id).subscribe({
            next: (category) => {
                this.categoryForm.patchValue({
                    name: category.name,
                    description: category.description
                });
            },
            error: (error) => {
                console.error('Error loading category:', error);
                alert('Erreur lors du chargement de la catégorie');
            }
        });
    }

    onSubmit(): void {
        if (this.categoryForm.valid) {
            const category: Category = this.categoryForm.value;

            if (this.isEditMode && this.categoryId) {
                this.categoryService.update(this.categoryId, category).subscribe({
                    next: () => {
                        alert('Catégorie modifiée avec succès');
                        this.router.navigate(['/categories']);
                    },
                    error: (error) => {
                        console.error('Error updating category:', error);
                        alert('Erreur lors de la modification de la catégorie');
                    }
                });
            } else {
                this.categoryService.create(category).subscribe({
                    next: () => {
                        alert('Catégorie créée avec succès');
                        this.router.navigate(['/categories']);
                    },
                    error: (error) => {
                        console.error('Error creating category:', error);
                        alert('Erreur lors de la création de la catégorie');
                    }
                });
            }
        }
    }

    cancel(): void {
        this.router.navigate(['/categories']);
    }
}
