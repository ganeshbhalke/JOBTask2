import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-job-task',
  templateUrl: './job-task.component.html',
  styleUrls: ['./job-task.component.scss']
})
export class JobTaskComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  OnSubForm(form:NgForm){
      console.log(form.value);

      
    
  }

}
