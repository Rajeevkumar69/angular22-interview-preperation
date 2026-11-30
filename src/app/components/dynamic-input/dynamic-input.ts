import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormArray, FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  selector: 'app-dynamic-input',
  styleUrl: './dynamic-input.scss',
  templateUrl: './dynamic-input.html',
})
export class DynamicInput {

  public userForm = new FormGroup({
    names: new FormArray([new FormControl('')])
  })

  get names(): FormArray {
    return this.userForm.get('names') as FormArray
  }

  public addNewControl() {
    this.names.push(new FormControl(''))
  }

  public removeControl(index: any) {
    if (this.names.length > 1) {
      this.names.removeAt(index)
    }
  }

  public saveForm() {
    console.log(this.userForm.value);
  }
}
