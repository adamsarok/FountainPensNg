import { Component, inject } from '@angular/core';
import {
  MatDialogRef,
  MAT_DIALOG_DATA,
  MatDialogModule,
} from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

@Component({
    selector: 'app-message-box',
    imports: [MatDialogModule, MatButtonModule],
    templateUrl: './message-box.component.html',
    styleUrl: './message-box.component.css'
})
export class MessageBoxComponent {  dialogRef = inject<MatDialogRef<MessageBoxComponent>>(MatDialogRef);
  data = inject<{
    title: string;
    message: string;
}>(MAT_DIALOG_DATA);


  // onNoClick(): void {
  //   this.dialogRef.close(false); // Return false if "No" is clicked
  // }
}
