import { Component, OnInit } from '@angular/core';
import { PostService } from '../../services/post.service';
import { Ipost } from '../../models/postinterface';

@Component({
  selector: 'app-postthree',
  templateUrl: './postthree.component.html',
  styleUrls: ['./postthree.component.scss']
})
export class PostthreeComponent implements OnInit {
  postsArr: Array<Ipost> = []
  //create the instance
  private postService = new PostService()
  constructor() { }

  ngOnInit(): void {
    this.postsArr = this.postService.fetchPost()
  }


  onRemove(id: number) {
    console.log(id)
    this.postService.removePost(id)
  }
}
