import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormArray, FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule, ReactiveFormsModule, CommonModule],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {

  public dynamicForm = new FormGroup({
    inputs: new FormArray([
      new FormControl('', { nonNullable: true })
    ])
  })

  get inputFields(): FormArray {
    return this.dynamicForm.get('inputs') as FormArray;
  }

  public addFields() {
    return this.inputFields.push(
      new FormControl('', { nonNullable: true })
    )
  }

  public removeFields(index: number) {
    if (this.inputFields.length > 1) {
      this.inputFields.removeAt(index)
    }
  }

  public onSubmit() {
    console.log(this.dynamicForm.value);
  }
}