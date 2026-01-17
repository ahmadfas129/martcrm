import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from './user.entity';
import { Contact } from './contact.entity';

export enum DealStage {
    LEAD = 'lead',
    QUALIFIED = 'qualified',
    PROPOSAL = 'proposal',
    NEGOTIATION = 'negotiation',
    CLOSED_WON = 'closed_won',
    CLOSED_LOST = 'closed_lost',
}

@Entity('deals')
export class Deal {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    name: string;

    @Column({ type: 'decimal', precision: 12, scale: 2 })
    amount: number;

    @Column({ default: 'usd' })
    currency: string;

    @Column({
        type: 'text',
        default: DealStage.LEAD,
    })
    stage: DealStage;

    @Column({ type: 'int', default: 0 })
    probability: number;

    @Column({ nullable: true })
    expectedCloseDate: Date;

    @Column({ nullable: true })
    actualCloseDate: Date;

    @Column({ type: 'text', nullable: true })
    description: string;

    @ManyToOne(() => Contact, { onDelete: 'SET NULL' })
    @JoinColumn({ name: 'contactId' })
    contact: Contact;

    @Column({ nullable: true })
    contactId: string;

    @ManyToOne(() => User, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'ownerId' })
    owner: User;

    @Column()
    ownerId: string;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
