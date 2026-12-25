import { Component, computed, EventEmitter, Input, Output, signal } from '@angular/core';
import { DUMMY_USERS } from '../dummy-tasks';

// const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length);

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css',
})
export class UserComponent {
  // selectedUser = signal(DUMMY_USERS[randomIndex]);
  // userAvatar = computed(() => '../../assets/users/' + this.selectedUser().avatar);
  // logger() {
  //   console.log(this.selectedUser);

  // }

  @Input() avatar!: string;
  @Input() name!: string;
  @Input() id!: string;

  @Output() select= new EventEmitter<string>();
  get imagePath() {
    return '../../assets/users/' + this.avatar;
  }
  onSelectUser() {
    this.select.emit(this.id);
        
    // const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length);
    // this.selectedUser = DUMMY_USERS[randomIndex];
    // this.selectedUser.set(DUMMY_USERS[randomIndex]);
  }
  // get UserAvatar() {
  //   return '../assets/users/' + this.selectedUser().avatar;
  // }
}
