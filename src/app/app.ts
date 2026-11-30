import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormArray, FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {


  public formGroup = new FormGroup({
    names: new FormArray([new FormControl('')])
  })

  get names(): FormArray {
    return this.formGroup.get('names') as FormArray;
  }

  public addNewControl() {
    this.names.push(new FormControl(''));
  }

  public removeControl(index: any) {

    if (this.names.length > 1) {
      this.names.removeAt(index);
    }
  }


  public submitForm() {
    console.log(this.formGroup.value);
  }


}