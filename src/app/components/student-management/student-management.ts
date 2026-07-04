import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-student-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-management.html',
  styleUrls: ['./student-management.css']
})
export class StudentManagementComponent implements OnInit {

  students:any[]=[];

  student={
    id:0,
    studentName:'',
    rollNumber:'',
    className:'',
    section:'',
    parentName:'',
    phone:'',
    busId:1,
    address:'',
    status:'ACTIVE'
  };

  editMode=false;

  constructor(private service:StudentService){}

  ngOnInit(){
    this.load();
  }

  load(){
    this.service.getAll().subscribe((res:any)=>{
      this.students=res;
    });
  }

  save(){

    if(this.editMode){

      this.service.update(this.student.id,this.student).subscribe(()=>{

        this.reset();

        this.load();

      });

    }else{

      this.service.add(this.student).subscribe(()=>{

        this.reset();

        this.load();

      });

    }

  }

  edit(student:any){

    this.editMode=true;

    this.student={...student};

  }

  delete(id:number){

    if(confirm("Delete Student?")){

      this.service.delete(id).subscribe(()=>{

        this.load();

      });

    }

  }

  reset(){

    this.editMode=false;

    this.student={
      id:0,
      studentName:'',
      rollNumber:'',
      className:'',
      section:'',
      parentName:'',
      phone:'',
      busId:1,
      address:'',
      status:'ACTIVE'
    };

  }

}