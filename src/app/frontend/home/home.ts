import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { HomeService } from '../../core/service/home-service';
import { IHome } from '../../core/model/home.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  constructor(
    private homeSercive: HomeService,
    private cdr: ChangeDetectorRef,
  ) {}
  myHome!: IHome;

  ngOnInit(): void {
    this.homeSercive.getHome().subscribe((data) => {
      this.myHome = data;
      this.cdr.detectChanges();
    });
  }
}
