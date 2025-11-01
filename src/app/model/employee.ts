export class EmployeeModel{
    name: string;
    empId : number;
    email:string;
    city:string;
    state:string;
    contactNo:string ;
    address:string ; 
    Pincode:string;
    constructor(){
        this.name = '';
        this.empId = 1;
        this.email = '' ;
        this.address= '';
        this.city = '' ;
        this.contactNo = '';
        this.state = '';
        this.Pincode = '';
    }
}