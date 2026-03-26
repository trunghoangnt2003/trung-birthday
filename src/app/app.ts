import { Component, signal, computed, OnInit, OnDestroy } from '@angular/core';
import confetti from 'canvas-confetti';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit, OnDestroy {
  private intervalId: any;

  readonly birthdayName = signal('Nguyễn Thành Trung');
  readonly birthDate = signal('26/03/2003');
  readonly partyDate = signal('26/03/2026');
  readonly partyTime = signal('19:30');
  readonly partyAddress = signal('112 Nguyễn Văn Tuyết, Hà Nội');
  readonly age = signal(23);

  readonly days = signal(0);
  readonly hours = signal(0);
  readonly minutes = signal(0);
  readonly seconds = signal(0);

  readonly isPartyTime = computed(() => {
    return (
      this.days() <= 0 &&
      this.hours() <= 0 &&
      this.minutes() <= 0 &&
      this.seconds() <= 0
    );
  });

  readonly bootMessages = signal<string[]>([]);
  readonly showContent = signal(false);
  readonly typedCommand = signal('');

  private readonly allBootMessages = [
    '[OK] Loading birthday_invitation.exe...',
    '[OK] Initializing party_mode v23.0...',
    '[OK] Guest list loaded.',
    '[OK] Location: 112 Nguyễn Văn Tuyết, Hà Nội',
    '[OK] System ready.',
  ];

  readonly googleMapsLink = signal(
    'https://www.google.com/maps/search/112+Nguy%E1%BB%85n+V%C4%83n+Tuy%E1%BA%BFt,+H%C3%A0+N%E1%BB%99i'
  );

  ngOnInit() {
    this.updateCountdown();
    this.intervalId = setInterval(() => this.updateCountdown(), 1000);
    this.runBootSequence();
  }

  ngOnDestroy() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
    if (this.confettiInterval) {
      clearInterval(this.confettiInterval);
    }
  }

  private updateCountdown() {
    const target = new Date('2026-03-26T19:30:00+07:00').getTime();
    const now = Date.now();
    const diff = target - now;

    if (diff <= 0) {
      this.days.set(0);
      this.hours.set(0);
      this.minutes.set(0);
      this.seconds.set(0);
      return;
    }

    this.days.set(Math.floor(diff / (1000 * 60 * 60 * 24)));
    this.hours.set(Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)));
    this.minutes.set(Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)));
    this.seconds.set(Math.floor((diff % (1000 * 60)) / 1000));
  }

  private runBootSequence() {
    const command = './run_birthday --guest=YOU';
    let charIndex = 0;

    const typeInterval = setInterval(() => {
      if (charIndex <= command.length) {
        this.typedCommand.set(command.substring(0, charIndex));
        charIndex++;
      } else {
        clearInterval(typeInterval);
        this.showBootMessages();
      }
    }, 50);
  }

  private showBootMessages() {
    let msgIndex = 0;
    const msgInterval = setInterval(() => {
      if (msgIndex < this.allBootMessages.length) {
        this.bootMessages.update((msgs) => [...msgs, this.allBootMessages[msgIndex]]);
        msgIndex++;
      } else {
        clearInterval(msgInterval);
        setTimeout(() => {
          this.showContent.set(true);
          this.launchConfetti();
        }, 300);
      }
    }, 180);
  }

  private confettiInterval: any;

  launchConfetti() {
    // Initial burst from both sides
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { x: 0.15, y: 0.6 },
      colors: ['#00ff41', '#00e5ff', '#ffd600', '#ff1744'],
    });
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { x: 0.85, y: 0.6 },
      colors: ['#00ff41', '#00e5ff', '#ffd600', '#ff1744'],
    });

    // Gentle repeating confetti every 8 seconds
    this.confettiInterval = setInterval(() => {
      confetti({
        particleCount: 15,
        spread: 60,
        origin: { x: Math.random(), y: 0 },
        colors: ['#00ff41', '#00e5ff', '#ffd600'],
        gravity: 0.8,
        ticks: 200,
      });
    }, 8000);
  }
}
