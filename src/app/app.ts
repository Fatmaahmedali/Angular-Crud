import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { EmployeeModel } from './model/employee';

@Component({
  selector: 'app-root',
  standalone:true,
  imports: [RouterOutlet , ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Angular-Crud');
  employeeForm :FormGroup = new FormGroup({});
  employeeObj : EmployeeModel = new EmployeeModel();
  employeeList : EmployeeModel[] =[];
  constructor(){
    //take from localstorage
    this.createForm();
    debugger;
    const oldData = localStorage.getItem('EmpData')
    if(oldData !=null){
      const parseData = JSON.parse(oldData); // convert string to object or array 
      this.employeeList = parseData;
    }
  }
  createForm(){
    this.employeeForm = new FormGroup({
      empId : new FormControl(this.employeeObj.empId),
      name : new FormControl(this.employeeObj.name , [Validators.required]), 
      Pincode : new FormControl(this.employeeObj.Pincode ,[Validators.required , Validators.minLength(6)]),
      address : new FormControl(this.employeeObj.address),
      city : new FormControl(this.employeeObj.city),
      contactNo : new FormControl(this.employeeObj.contactNo),
      email : new FormControl(this.employeeObj.email),
      state : new FormControl(this.employeeObj.state),
    })
  }
  reset(){
    this.employeeObj = new EmployeeModel() ; 
    this.createForm();
  }
  onSave(){
    // convert to localstorage 
    debugger;
    const oldData = localStorage.getItem('EmpData')
    if(oldData !=null){
      const parseData = JSON.parse(oldData);
      this.employeeForm.controls['empId'].setValue(parseData.length +1);
      this.employeeList.unshift(this.employeeForm.value)
    }else{
      this.employeeList.unshift(this.employeeForm.value)
    }
    this.reset();
    localStorage.setItem("EmpData" , JSON.stringify(this.employeeList)) // key => empdata && convert array or object to sting 
  }
  onEdit(item:any){
    this.employeeObj = item
    this.createForm();
  }
  onUpdate(){
    const record = this.employeeList.find(m => m.empId == this.employeeForm.controls['empId'].value)
    if(record != undefined){
      record.address = this.employeeForm.controls['address'].value
      record.name = this.employeeForm.controls['name'].value
      record.contactNo = this.employeeForm.controls['contactNo'].value
    }
    localStorage.setItem('EmpData',JSON.stringify(this.employeeList) )
    this.reset();
  }
  onDelete(){
    const isDelete = confirm('Are you sure want to Delete');
    if(isDelete){
    const index = this.employeeList.findIndex(m => m.empId)
    this.employeeList.splice(index,1)
    localStorage.setItem('EmpData',JSON.stringify(this.employeeList) )
  }
  }
}
