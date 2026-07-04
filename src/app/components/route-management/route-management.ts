import { Component,OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { RouteService } from '../../services/route.service';

@Component({
selector:'app-route-management',
standalone:true,
imports:[CommonModule,FormsModule],
templateUrl:'./route-management.html',
styleUrls:['./route-management.css']
})
export class RouteManagement implements OnInit{

routes:any[]=[];

route={
routeName:'',
source:'',
destination:'',
distance:0,
estimatedTime:0
};

constructor(private service:RouteService){}

ngOnInit(){
this.load();
}

load(){
this.service.getAll().subscribe((res:any)=>{
this.routes=res;
});
}

save(){
this.service.add(this.route).subscribe(()=>{
this.load();

this.route={
routeName:'',
source:'',
destination:'',
distance:0,
estimatedTime:0
};

});
}

delete(id:number){
this.service.delete(id).subscribe(()=>{
this.load();
});
}

}