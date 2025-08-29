import { Entities } from '@/shared/enums/entities.enum';
import { Exclude } from 'class-transformer';
import { hash } from 'bcryptjs';
import {
  BeforeInsert,
  BeforeUpdate,
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  JoinTable,
  ManyToMany,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Jobs } from './jobs.entity';
import {
  Gender,
  Intentions,
  SignupSource,
  UsersStatus,
} from '@/shared/enums/users.enum';
import { Messages } from './messages.entity';
import { Reviews } from './reviews.entity';
import { Categories } from './categories.entity';
import { Cities } from './cities.entity';
import { Subscriptions } from './subscriptions.entity';

@Entity({ name: Entities.USERS })
export class Users {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 200, nullable: true })
  name?: string;

  @Column({ name: 'last_name', type: 'varchar', length: 200, nullable: true })
  lastName?: string;

  @Column({ type: 'varchar', length: 320, unique: true })
  email: string;

  @Column({ name: 'signup_source', type: 'varchar', length: 50 })
  signupSource: SignupSource;

  @Column({ name: 'token_version', type: 'int', default: 0 })
  tokenVersion: number;

  @Column({ type: 'text', nullable: true })
  phone?: string;

  @Column({ name: 'birth_date', type: 'date', nullable: true })
  birthDate?: Date;

  @Column({ type: 'varchar', length: 10, nullable: true })
  gender?: Gender;

  @Column({ type: 'text', nullable: true })
  bio?: string;

  @Column({ type: 'text', nullable: true })
  profession?: string;

  @ManyToOne(() => Cities, (cities) => cities.users)
  @JoinColumn({ name: 'cities_id' })
  cities?: Cities;

  @Column({ type: 'text', nullable: true })
  neighborhood?: string;

  @Column({ type: 'text', nullable: true })
  municipality?: string;

  @Exclude()
  @Column({ type: 'text', nullable: true, select: false })
  password?: string;

  @Column({ type: 'text', array: true, nullable: true })
  intentions?: Intentions[];

  @Column({ type: 'text', nullable: true })
  image?: string;

  @Column({ name: 'identity_document', type: 'text', nullable: true })
  identityDocument?: string;

  @Column({ type: 'varchar', length: 200, default: UsersStatus.ENABLED })
  status: UsersStatus;

  @Column({ name: 'is_admin', type: 'boolean', default: false })
  isAdmin: boolean;

  @OneToMany(() => Jobs, (jobs) => jobs.users)
  jobs: Jobs[];

  @OneToMany(() => Messages, (messages) => messages.sender)
  sentMessages: Messages[];

  @OneToMany(() => Messages, (messages) => messages.receiver)
  receivedMessages: Messages[];

  @OneToMany(() => Reviews, (reviews) => reviews.reviewer)
  writtenReviews: Reviews[];

  @OneToMany(() => Reviews, (reviews) => reviews.reviewed)
  receivedReviews: Reviews[];

  @OneToMany(() => Subscriptions, (subscriptions) => subscriptions.users)
  subscriptions: Subscriptions[];

  @ManyToMany(() => Categories, (categories) => categories.users)
  @JoinTable({
    name: Entities.USERS_CATEGORIES,
    joinColumn: { name: 'users_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'categories_id', referencedColumnName: 'id' },
  })
  categories: Categories[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @BeforeInsert()
  async hashPassword() {
    if (!this.password) return;
    this.password = await hash(this.password, 10);
  }

  @BeforeInsert()
  @BeforeUpdate()
  normalizeEmail() {
    if (!this.email) return;
    const email = this.email.toLowerCase().trim();
    if (this.email !== email) this.email = email;
  }
}
