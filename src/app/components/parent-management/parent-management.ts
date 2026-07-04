import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ParentService } from '../../services/parent.service';

@Component({
  selector: 'app-parent-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './parent-management.html',
  styleUrls: ['./parent-management.css']
})
export class ParentManagement implements OnInit {

  parents:any[]=[];

  parent={

    fullName:'',
    email:'',
    phone:'',
    address:''

  };

  constructor(private service:ParentService){}

  ngOnInit(){

    this.load();

  }

  load(){

    this.service.getAll().subscribe((res:any)=>{

      this.parents=res;

    });

  }

  save(){

    this.service.add(this.parent).subscribe(()=>{

      this.load();

      this.parent={

        fullName:'',
        email:'',
        phone:'',
        address:''

      };

    });

  }

  delete(id:number){

    this.service.delete(id).subscribe(()=>{

      this.load();

    });

  }

}