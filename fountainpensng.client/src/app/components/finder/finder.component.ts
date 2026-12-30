import { Component, NgZone, OnInit, inject } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { SearchResult } from '../../../dtos/SearchResult';
import { FinderService } from '../../services/finder.service';
import { Router } from '@angular/router';

import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';

@Component({
    selector: 'app-finder',
    imports: [MatTableModule, ReactiveFormsModule, MatFormField, MatLabel, MatInputModule, MatButtonModule],
    templateUrl: './finder.component.html',
    styleUrl: './finder.component.css'
})
export class FinderComponent implements OnInit {
  private finderService = inject(FinderService);
  private router = inject(Router);
  private fb = inject(FormBuilder);
  private snackBar = inject(MatSnackBar);
  private zone = inject(NgZone);

  displayedColumns: string[] = ['searchResultType', 'maker', 'model', 'color', 'comment', 'rating'];
  dataSource: SearchResult[] = [];
  form: FormGroup = new FormGroup({});

  ngOnInit(): void {
    this.form = this.fb.group({
      fulltext: ['', Validators.nullValidator],
    });
  }

  onSubmit() {
    const fulltext = this.form.get('fulltext')?.value;
    this.finderService.getSearchResults(fulltext).subscribe({
      next: r => {
        this.showSnack('Search successful');
        this.dataSource = r;
      },
      error: (err) => {
        this.showSnack('Search failed:' + err);
      },
    });
  }

  showSnack(msg: string): void {
    this.zone.run(() => {
      this.snackBar.open(msg, 'Close', { duration: 3000 });
    });
  }

  openResult(id: number, searchResultType: string) {
    console.log(id, searchResultType);
    //TODO!!!
    //this.router.navigate(['/ink/' + id]);
  }
}
