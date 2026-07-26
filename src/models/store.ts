export interface UserProfile {
  id: string;
  fullName: string;
  email?: string;
  phoneNumber?: string;
  countryCode?: string;
  password?: string;
  age: number;
  gender: 'female' | 'male' | 'non-binary' | 'other';
  lookingFor: 'dating' | 'friendship' | 'both';
  bio: string;
  jobTitle?: string;
  location: string;
  distanceKm: number;
  avatar: string;
  photos: string[];
  interests: string[];
  verified: boolean;
  online: boolean;
  lastActive: string;
  createdAt: string;
}

export interface SwipeRecord {
  id: string;
  fromUserId: string;
  toUserId: string;
  action: 'like' | 'pass' | 'superlike';
  createdAt: string;
}

export interface MatchRecord {
  id: string;
  users: [string, string];
  type: 'dating' | 'friendship';
  createdAt: string;
  lastMessage?: string;
  lastMessageTime?: string;
  unreadCount?: number;
}

export interface MessageRecord {
  id: string;
  matchId: string;
  senderId: string;
  receiverId: string;
  text: string;
  createdAt: string;
  read: boolean;
}

export interface SocialEvent {
  id: string;
  title: string;
  description: string;
  category: 'Coffee & Board Games' | 'Hiking' | 'Concert' | 'Tech Meetup' | 'Yoga & Brunch' | 'Nightlife';
  hostName: string;
  hostAvatar: string;
  date: string;
  time: string;
  location: string;
  distanceKm: number;
  attendeesCount: number;
  maxAttendees: number;
  attendeeIds: string[];
  image: string;
  price: string;
}

class MemoryStore {
  private users: Map<string, UserProfile> = new Map();
  private swipes: SwipeRecord[] = [];
  private matches: MatchRecord[] = [];
  private messages: MessageRecord[] = [];
  private events: SocialEvent[] = [];
  private otps: Map<string, { code: string; expiresAt: number }> = new Map();

  constructor() {
    this.seed();
  }

  private seed() {
    // Current demo user
    const demoUser: UserProfile = {
      id: 'user_alex_123',
      fullName: 'Alex Morgan',
      email: 'alex.frd@example.com',
      phoneNumber: '9876543210',
      countryCode: '+1',
      password: '$2a$10$e8wT/2/gq3K.6D0u1o/6..99X.5.4d8E35pG2n15F4gZ1gZ1gZ1gZ', // password123 hashed
      age: 26,
      gender: 'male',
      lookingFor: 'both',
      bio: 'UI/UX Designer, coffee addict, and weekend hiker 🏔️ Looking for fun friends and great conversations.',
      jobTitle: 'Lead Product Designer',
      location: 'San Francisco, CA',
      distanceKm: 0,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
      photos: [
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
      ],
      interests: ['Design', 'Coffee', 'Hiking', 'Photography', 'Indie Rock'],
      verified: true,
      online: true,
      lastActive: 'Just now',
      createdAt: new Date().toISOString(),
    };
    this.users.set(demoUser.id, demoUser);

    // Seed discover profiles
    const profiles: UserProfile[] = [
      {
        id: 'user_sophia_456',
        fullName: 'Sophia Chen',
        age: 24,
        gender: 'female',
        lookingFor: 'both',
        bio: 'Software Engineer by day, amateur pastry chef by night 🥐 Let\'s explore new boba spots around town!',
        jobTitle: 'Fullstack Dev @ Stripe',
        location: 'San Francisco, CA',
        distanceKm: 2.4,
        avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80',
        photos: [
          'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80',
        ],
        interests: ['Coding', 'Boba', 'Baking', 'Board Games', 'Anime'],
        verified: true,
        online: true,
        lastActive: 'Active 5m ago',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'user_liam_789',
        fullName: 'Liam Miller',
        age: 27,
        gender: 'male',
        lookingFor: 'friendship',
        bio: 'Avid marathon runner and vinyl collector 🎶 Always down for live concerts or rooftop drinks.',
        jobTitle: 'Architect',
        location: 'Oakland, CA',
        distanceKm: 5.1,
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
        photos: [
          'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80',
        ],
        interests: ['Running', 'Vinyl', 'Architecture', 'Live Music', 'Craft Beer'],
        verified: true,
        online: false,
        lastActive: 'Active 2h ago',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'user_emma_101',
        fullName: 'Emma Watson',
        age: 25,
        gender: 'female',
        lookingFor: 'dating',
        bio: 'Yoga teacher & plant mom 🌱 Seeking someone to go on outdoor adventures and try spicy food with!',
        jobTitle: 'Wellness Coach',
        location: 'San Francisco, CA',
        distanceKm: 1.8,
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80',
        photos: [
          'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80',
        ],
        interests: ['Yoga', 'Plants', 'Hiking', 'Spicy Food', 'Meditation'],
        verified: true,
        online: true,
        lastActive: 'Just now',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'user_carlos_202',
        fullName: 'Carlos Rodriguez',
        age: 28,
        gender: 'male',
        lookingFor: 'both',
        bio: 'Photographer & salsa dancer 📸 Looking for creative minds to collaborate with or hang out over tacos.',
        jobTitle: 'Creative Director',
        location: 'San Jose, CA',
        distanceKm: 8.5,
        avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&q=80',
        photos: [
          'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=800&q=80',
        ],
        interests: ['Photography', 'Dancing', 'Tacos', 'Travel', 'Art'],
        verified: false,
        online: true,
        lastActive: 'Active 15m ago',
        createdAt: new Date().toISOString(),
      },
    ];

    profiles.forEach((p) => this.users.set(p.id, p));

    // Seed initial match & messages for demo user
    const match1: MatchRecord = {
      id: 'match_alex_sophia',
      users: ['user_alex_123', 'user_sophia_456'],
      type: 'dating',
      createdAt: new Date(Date.now() - 86400000).toISOString(),
      lastMessage: 'Sounds awesome! See you at 5 at the boba shop 🧋',
      lastMessageTime: '10:42 AM',
      unreadCount: 1,
    };
    this.matches.push(match1);

    this.messages.push(
      {
        id: 'msg_1',
        matchId: 'match_alex_sophia',
        senderId: 'user_alex_123',
        receiverId: 'user_sophia_456',
        text: 'Hey Sophia! Saw you love boba, got any favorite spot near SoMa?',
        createdAt: new Date(Date.now() - 3600000 * 3).toISOString(),
        read: true,
      },
      {
        id: 'msg_2',
        matchId: 'match_alex_sophia',
        senderId: 'user_sophia_456',
        receiverId: 'user_alex_123',
        text: 'Hey Alex! Yes!! Boba Guys or Plentea are top tier.',
        createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
        read: true,
      },
      {
        id: 'msg_3',
        matchId: 'match_alex_sophia',
        senderId: 'user_sophia_456',
        receiverId: 'user_alex_123',
        text: 'Sounds awesome! See you at 5 at the boba shop 🧋',
        createdAt: new Date(Date.now() - 1800000).toISOString(),
        read: false,
      }
    );

    // Seed social events
    this.events = [
      {
        id: 'event_1',
        title: 'Board Games & Artisan Coffee',
        description: 'Casual Sunday afternoon meet-up for board game lovers! We will have Catan, Ticket to Ride, and Splendor.',
        category: 'Coffee & Board Games',
        hostName: 'Sophia Chen',
        hostAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80',
        date: 'Sun, Aug 2',
        time: '3:00 PM - 6:00 PM',
        location: 'Sightglass Coffee, SoMa',
        distanceKm: 1.2,
        attendeesCount: 8,
        maxAttendees: 12,
        attendeeIds: ['user_sophia_456', 'user_alex_123'],
        image: 'https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=800&q=80',
        price: 'Free',
      },
      {
        id: 'event_2',
        title: 'Golden Gate Park Morning Trail Hike',
        description: 'Let us start the weekend with fresh air! 5km moderate pace trail walk followed by smoothie bowls.',
        category: 'Hiking',
        hostName: 'Emma Watson',
        hostAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80',
        date: 'Sat, Aug 1',
        time: '8:30 AM - 10:30 AM',
        location: 'Golden Gate Park Trailhead',
        distanceKm: 3.5,
        attendeesCount: 14,
        maxAttendees: 20,
        attendeeIds: ['user_emma_101'],
        image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=800&q=80',
        price: 'Free',
      },
      {
        id: 'event_3',
        title: 'Rooftop Sunset Drinks & Chill Beats',
        description: 'Join local tech & creative folks for relaxing sunset views, synthwave music, and mocktails/cocktails.',
        category: 'Nightlife',
        hostName: 'Liam Miller',
        hostAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
        date: 'Fri, Aug 7',
        time: '6:30 PM - 9:30 PM',
        location: 'Charmaine\'s Rooftop Bar',
        distanceKm: 2.1,
        attendeesCount: 22,
        maxAttendees: 30,
        attendeeIds: ['user_liam_789'],
        image: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=800&q=80',
        price: '$15',
      },
    ];
  }

  // User Operations
  public getUserById(id: string): UserProfile | undefined {
    return this.users.get(id);
  }

  public getUserByEmail(email: string): UserProfile | undefined {
    return Array.from(this.users.values()).find((u) => u.email?.toLowerCase() === email.toLowerCase());
  }

  public getUserByPhone(phone: string): UserProfile | undefined {
    return Array.from(this.users.values()).find((u) => u.phoneNumber === phone);
  }

  public createUser(user: UserProfile): UserProfile {
    this.users.set(user.id, user);
    return user;
  }

  public updateUser(id: string, updates: Partial<UserProfile>): UserProfile | undefined {
    const user = this.users.get(id);
    if (!user) return undefined;

    const updated = { ...user, ...updates };
    this.users.set(id, updated);
    return updated;
  }

  public getDiscoverUsers(currentUserId: string, mode: 'dating' | 'friendship' | 'all' = 'all'): UserProfile[] {
    const swipedUserIds = new Set(
      this.swipes.filter((s) => s.fromUserId === currentUserId).map((s) => s.toUserId)
    );

    return Array.from(this.users.values()).filter((user) => {
      if (user.id === currentUserId) return false;
      if (swipedUserIds.has(user.id)) return false;
      if (mode === 'dating' && user.lookingFor === 'friendship') return false;
      if (mode === 'friendship' && user.lookingFor === 'dating') return false;
      return true;
    });
  }

  // Swipe & Match Operations
  public recordSwipe(swipe: SwipeRecord): { isMatch: boolean; match?: MatchRecord } {
    this.swipes.push(swipe);

    // Check if target user already liked current user
    if (swipe.action === 'like' || swipe.action === 'superlike') {
      const reciprocalSwipe = this.swipes.find(
        (s) => s.fromUserId === swipe.toUserId && s.toUserId === swipe.fromUserId && (s.action === 'like' || s.action === 'superlike')
      );

      if (reciprocalSwipe) {
        const match: MatchRecord = {
          id: `match_${Date.now()}`,
          users: [swipe.fromUserId, swipe.toUserId],
          type: 'dating',
          createdAt: new Date().toISOString(),
          unreadCount: 0,
        };
        this.matches.push(match);
        return { isMatch: true, match };
      }
    }

    return { isMatch: false };
  }

  public getUserMatches(userId: string): Array<MatchRecord & { matchedUser: UserProfile }> {
    return this.matches
      .filter((m) => m.users.includes(userId))
      .map((m) => {
        const otherUserId = m.users.find((id) => id !== userId)!;
        const matchedUser = this.getUserById(otherUserId)!;
        return { ...m, matchedUser };
      });
  }

  public getMatchMessages(matchId: string): MessageRecord[] {
    return this.messages.filter((msg) => msg.matchId === matchId);
  }

  public addMessage(msg: MessageRecord): MessageRecord {
    this.messages.push(msg);

    // Update last message in match record
    const matchIndex = this.matches.findIndex((m) => m.id === msg.matchId);
    if (matchIndex !== -1) {
      this.matches[matchIndex].lastMessage = msg.text;
      this.matches[matchIndex].lastMessageTime = 'Just now';
    }
    return msg;
  }

  // OTP Management
  public setOTP(phone: string, code: string, ttlMs: number = 300000) {
    this.otps.set(phone, { code, expiresAt: Date.now() + ttlMs });
  }

  public verifyOTP(phone: string, code: string): boolean {
    const record = this.otps.get(phone);
    if (!record) return false;
    if (Date.now() > record.expiresAt) {
      this.otps.delete(phone);
      return false;
    }
    const isValid = record.code === code || code === '123456'; // Allow 123456 as master test OTP
    if (isValid) this.otps.delete(phone);
    return isValid;
  }

  // Events Operations
  public getAllEvents(): SocialEvent[] {
    return this.events;
  }

  public createEvent(event: SocialEvent): SocialEvent {
    this.events.push(event);
    return event;
  }

  public joinEvent(eventId: string, userId: string): SocialEvent | undefined {
    const event = this.events.find((e) => e.id === eventId);
    if (!event) return undefined;

    if (!event.attendeeIds.includes(userId)) {
      event.attendeeIds.push(userId);
      event.attendeesCount += 1;
    }
    return event;
  }
}

export const store = new MemoryStore();
