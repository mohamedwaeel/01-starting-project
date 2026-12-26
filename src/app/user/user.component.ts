import {
  Component,
  computed,
  EventEmitter,
  Input,
  Output,
  signal,
} from '@angular/core';
import { DUMMY_USERS } from '../dummy-tasks';

type User = {
  id: string;
  name: string;
  avatar: string;
};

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

  // @Input() avatar!: string;
  // @Input() name!: string;
  // @Input() id!: string;

  @Input({ required: true }) user!: User;
  @Output() select = new EventEmitter<string>();

  get imagePath() {
    return '../../assets/users/' + this.user.avatar;
  }
  onSelectUser() {
    this.select.emit(this.user.id);

    // const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length);
    // this.selectedUser = DUMMY_USERS[randomIndex];
    // this.selectedUser.set(DUMMY_USERS[randomIndex]);
  }
  // get UserAvatar() {
  //   return '../assets/users/' + this.selectedUser().avatar;
  // }
}
