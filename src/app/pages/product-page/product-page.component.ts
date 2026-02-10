import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common'
import { ProductComponent } from '../../components/product/product.component';
import { ModalComponent } from '../../components/modal/modal.component';
import { CreateProductComponent } from '../../components/create-product/create-product.component';
import { ProductsService } from '../../services/products.service';
import { ModalService } from '../../services/modal.service';

@Component({
  selector: 'app-product-page',
  standalone: true,
  imports: [CommonModule, FormsModule, ProductComponent, ModalComponent, CreateProductComponent],
  templateUrl: './product-page.component.html',
  styleUrls: ['./product-page.component.scss']
})
export class ProductPageComponent implements OnInit {
  readonly productsService = inject(ProductsService);
  readonly modalService = inject(ModalService);

  ngOnInit(): void {
    this.productsService.getAll().subscribe();
  }

  onSearch(value: string) {
    this.productsService.setTerm(value);
  }
}
