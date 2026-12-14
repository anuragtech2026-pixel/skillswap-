import React, { useState, useEffect, useRef, useMemo } from 'react';
import * as THREE from 'three';
import {
  Sparkles,
  Compass,
  Wallet,
  Calendar,
  Award,
  User,
  Bell,
  RotateCcw,
  Search,
  Filter,
  ArrowUpDown,
  Clock,
  Star,
  CheckCircle2,
  AlertCircle,
  Plus,
  X,
  ChevronRight,
  BookOpen,
  Users,
  TrendingUp,
  ShieldCheck,
  Download,
  Layers,
  Coins,
  ArrowLeft,
  Edit3,
  Check,
  Play,
  Menu,
} from 'lucide-react';

// ============================================================================
// CONSTANTS & ZERO-BLUE COLOR TOKENS
// ============================================================================
const STORAGE_KEY = 'skillswap_v1_state';
const ROLL_STORAGE_KEY = 'skillswap_roll_number';

const CATEGORIES = [
  'Programming',
  'Web Development',
  'Artificial Intelligence',
  'Graphic Design',
  'UI/UX Design',
  'Communication',
  'Languages',
  'Mathematics',
  'Business',
  'Video Editing',
  'Music',
  'Marketing',
];

const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];
const DURATIONS = [30, 60];

const CATEGORY_BADGE_STYLES = {
  Programming: 'bg-[#F0EAFE] text-[#51359B] border-[#C8B5F5]',
  'Web Development': 'bg-[#FFF9F0] text-[#51359B] border-[#F4C9B6]',
  'Artificial Intelligence': 'bg-[#F0EAFE] text-[#7652D6] border-[#C8B5F5]',
  'Graphic Design': 'bg-[#F4C9B6]/35 text-[#29243A] border-[#F4C9B6]',
  'UI/UX Design': 'bg-[#B8DCCB]/35 text-[#29243A] border-[#B8DCCB]',
  Communication: 'bg-[#FFF9F0] text-[#29243A] border-[#C8B5F5]',
  Languages: 'bg-[#B8DCCB]/40 text-[#29243A] border-[#B8DCCB]',
  Mathematics: 'bg-[#F0EAFE] text-[#51359B] border-[#C8B5F5]',
  Business: 'bg-[#F4C9B6]/30 text-[#29243A] border-[#F4C9B6]',
  'Video Editing': 'bg-[#F0EAFE] text-[#7652D6] border-[#C8B5F5]',
  Music: 'bg-[#FFF9F0] text-[#51359B] border-[#F4C9B6]',
  Marketing: 'bg-[#B8DCCB]/35 text-[#29243A] border-[#B8DCCB]',
};

// ============================================================================
// INITIAL SEED DATA GENERATOR
// ============================================================================
function buildInitialState() {
  const now = Date.now();
  const hr = 3600 * 1000;
  const day = 24 * hr;

  const isoOffset = (msOffset) => new Date(now + msOffset).toISOString();

  const members = [
    {
      id: 'M-1',
      name: 'Aarav Sharma',
      role: 'CS & Full-Stack Senior',
      department: 'Computer Science',
      bio: 'Building scalable web apps and mentoring peers in Python, React, and system architecture.',
      avatarBg: 'bg-[#7652D6]',
      initials: 'AS',
    },
    {
      id: 'M-2',
      name: 'Priya Verma',
      role: 'Product Designer & AI Researcher',
      department: 'Design & AI Lab',
      bio: 'Passionate about human-centered Figma systems, prompt workflows, and visual storytelling.',
      avatarBg: 'bg-[#51359B]',
      initials: 'PV',
    },
    {
      id: 'M-3',
      name: 'Rahul Mehta',
      role: 'Quant & Finance Fellow',
      department: 'Applied Mathematics',
      bio: 'Helping students master calculus, pitch decks, and financial modeling without jargon.',
      avatarBg: 'bg-[#8E6CE6]',
      initials: 'RM',
    },
    {
      id: 'M-4',
      name: 'Sneha Patel',
      role: 'Creative Director & Linguist',
      department: 'Media & Communication',
      bio: 'Teaching DaVinci Resolve, public speaking, Spanish conversation, and acoustic fingerstyle.',
      avatarBg: 'bg-[#6341BD]',
      initials: 'SP',
    },
  ];

  // Initial 10 credits per member via ledger
  const transactions = members.map((m, idx) => ({
    id: `TX-INIT-${idx + 1}`,
    memberId: m.id,
    type: 'Initial Grant',
    amount: 10,
    date: isoOffset(-5 * day),
    description: 'Welcome 10 Time Credits allocation',
    relatedId: 'WELCOME-10',
  }));

  const offers = [
    {
      id: 'OF-101',
      mentorId: 'M-1',
      title: 'Python Automation & Data Scripting',
      category: 'Programming',
      level: 'Beginner',
      duration: 60,
      credits: 2,
      ratingSum: 14.7,
      ratingCount: 3,
      description: 'Automate repetitive spreadsheets, file workflows, and REST APIs using clean Python scripts.',
      slots: [
        { id: 'SL-101-A', startTime: isoOffset(4 * hr), bookedBy: null },
        { id: 'SL-101-B', startTime: isoOffset(1 * day + 2 * hr), bookedBy: null },
        { id: 'SL-101-C', startTime: isoOffset(2 * day + 5 * hr), bookedBy: null },
      ],
    },
    {
      id: 'OF-102',
      mentorId: 'M-2',
      title: 'Figma Auto-Layout & Design Systems',
      category: 'UI/UX Design',
      level: 'Intermediate',
      duration: 60,
      credits: 3,
      ratingSum: 19.6,
      ratingCount: 4,
      description: 'Master responsive components, token variables, and interactive prototyping in Figma.',
      slots: [
        { id: 'SL-102-A', startTime: isoOffset(1.2 * hr), bookedBy: null }, // <2h test slot
        { id: 'SL-102-B', startTime: isoOffset(1 * day + 4 * hr), bookedBy: null },
        { id: 'SL-102-C', startTime: isoOffset(3 * day + 3 * hr), bookedBy: null },
      ],
    },
    {
      id: 'OF-103',
      mentorId: 'M-1',
      title: 'Modern React & Component Architecture',
      category: 'Web Development',
      level: 'Intermediate',
      duration: 60,
      credits: 3,
      ratingSum: 9.8,
      ratingCount: 2,
      description: 'Build fast, maintainable React interfaces with custom hooks and clean state patterns.',
      slots: [
        { id: 'SL-103-A', startTime: isoOffset(6 * hr), bookedBy: null },
        { id: 'SL-103-B', startTime: isoOffset(2 * day + 1 * hr), bookedBy: null },
      ],
    },
    {
      id: 'OF-104',
      mentorId: 'M-2',
      title: 'Applied LLM Prompting & RAG Pipelines',
      category: 'Artificial Intelligence',
      level: 'Advanced',
      duration: 60,
      credits: 4,
      ratingSum: 15.0,
      ratingCount: 3,
      description: 'Design structured prompts, semantic chunking, and retrieval workflows for real apps.',
      slots: [
        { id: 'SL-104-A', startTime: isoOffset(8 * hr), bookedBy: null },
        { id: 'SL-104-B', startTime: isoOffset(2 * day + 6 * hr), bookedBy: null },
        { id: 'SL-104-C', startTime: isoOffset(4 * day + 2 * hr), bookedBy: null },
      ],
    },
    {
      id: 'OF-105',
      mentorId: 'M-4',
      title: 'Brand Identity & Vector Poster Craft',
      category: 'Graphic Design',
      level: 'Beginner',
      duration: 30,
      credits: 2,
      ratingSum: 9.4,
      ratingCount: 2,
      description: 'Learn typography pairing, grid alignment, and color harmony for standout posters.',
      slots: [
        { id: 'SL-105-A', startTime: isoOffset(5 * hr), bookedBy: null },
        { id: 'SL-105-B', startTime: isoOffset(1 * day + 7 * hr), bookedBy: null },
      ],
    },
    {
      id: 'OF-106',
      mentorId: 'M-4',
      title: 'Executive Public Speaking & Stage Presence',
      category: 'Communication',
      level: 'Beginner',
      duration: 30,
      credits: 1,
      ratingSum: 19.2,
      ratingCount: 4,
      description: 'Overcome stage nervousness, structure persuasive talks, and command any room.',
      slots: [
        { id: 'SL-106-A', startTime: isoOffset(3 * hr), bookedBy: null },
        { id: 'SL-106-B', startTime: isoOffset(2 * day + 3 * hr), bookedBy: null },
        { id: 'SL-106-C', startTime: isoOffset(5 * day + 1 * hr), bookedBy: null },
      ],
    },
    {
      id: 'OF-107',
      mentorId: 'M-4',
      title: 'Conversational Spanish for Travelers',
      category: 'Languages',
      level: 'Beginner',
      duration: 30,
      credits: 1,
      ratingSum: 14.4,
      ratingCount: 3,
      description: 'Practice everyday greetings, dining phrases, and confident pronunciation from day one.',
      slots: [
        { id: 'SL-107-A', startTime: isoOffset(7 * hr), bookedBy: null },
        { id: 'SL-107-B', startTime: isoOffset(3 * day + 5 * hr), bookedBy: null },
      ],
    },
    {
      id: 'OF-108',
      mentorId: 'M-3',
      title: 'Linear Algebra & Probability Intuition',
      category: 'Mathematics',
      level: 'Intermediate',
      duration: 60,
      credits: 3,
      ratingSum: 14.8,
      ratingCount: 3,
      description: 'Visualize eigenvalues, vector spaces, and Bayes theorem with intuitive examples.',
      slots: [
        { id: 'SL-108-A', startTime: isoOffset(9 * hr), bookedBy: null },
        { id: 'SL-108-B', startTime: isoOffset(2 * day + 4 * hr), bookedBy: null },
      ],
    },
    {
      id: 'OF-109',
      mentorId: 'M-3',
      title: 'Startup Pitch Deck & Unit Economics',
      category: 'Business',
      level: 'Intermediate',
      duration: 60,
      credits: 4,
      ratingSum: 9.6,
      ratingCount: 2,
      description: 'Craft a compelling 10-slide investor story backed by CAC, LTV, and margin math.',
      slots: [
        { id: 'SL-109-A', startTime: isoOffset(10 * hr), bookedBy: null },
        { id: 'SL-109-B', startTime: isoOffset(4 * day + 4 * hr), bookedBy: null },
      ],
    },
    {
      id: 'OF-110',
      mentorId: 'M-4',
      title: 'Cinematic Cuts & Color Grading in DaVinci',
      category: 'Video Editing',
      level: 'Intermediate',
      duration: 60,
      credits: 3,
      ratingSum: 14.5,
      ratingCount: 3,
      description: 'Master J-cuts, pacing rhythm, sound risers, and warm filmic color wheels.',
      slots: [
        { id: 'SL-110-A', startTime: isoOffset(11 * hr), bookedBy: null },
        { id: 'SL-110-B', startTime: isoOffset(3 * day + 2 * hr), bookedBy: null },
      ],
    },
    {
      id: 'OF-111',
      mentorId: 'M-4',
      title: 'Acoustic Fingerstyle Guitar Essentials',
      category: 'Music',
      level: 'Beginner',
      duration: 30,
      credits: 2,
      ratingSum: 10.0,
      ratingCount: 2,
      description: 'Learn thumb independence, warm chord voicings, and percussive acoustic grooves.',
      slots: [
        { id: 'SL-111-A', startTime: isoOffset(12 * hr), bookedBy: null },
        { id: 'SL-111-B', startTime: isoOffset(5 * day + 3 * hr), bookedBy: null },
      ],
    },
    {
      id: 'OF-112',
      mentorId: 'M-3',
      title: 'Zero-Budget Content & Growth Funnels',
      category: 'Marketing',
      level: 'Beginner',
      duration: 30,
      credits: 2,
      ratingSum: 9.2,
      ratingCount: 2,
      description: 'Build organic distribution loops, high-converting landing hooks, and retention metrics.',
      slots: [
        { id: 'SL-112-A', startTime: isoOffset(14 * hr), bookedBy: null },
        { id: 'SL-112-B', startTime: isoOffset(6 * day + 2 * hr), bookedBy: null },
      ],
    },
    {
      id: 'OF-113',
      mentorId: 'M-1',
      title: 'Competitive Algorithms & Graph Mastery',
      category: 'Programming',
      level: 'Advanced',
      duration: 60,
      credits: 5,
      ratingSum: 15.0,
      ratingCount: 3,
      description: 'Deep dive into shortest paths, dynamic programming, and segment trees.',
      slots: [
        { id: 'SL-113-A', startTime: isoOffset(26 * hr), bookedBy: 'M-3' },
      ],
    },
  ];

  // Pre-seeded realistic bookings so Mentor Desk completion & Rating can also be tested immediately
  const bookings = [
    {
      id: 'BK-9001',
      offerId: 'OF-102',
      slotId: 'SL-SEED-1',
      skillTitle: 'Figma Auto-Layout & Design Systems',
      mentorId: 'M-2',
      learnerId: 'M-1',
      startTime: isoOffset(-0.5 * hr), // Started 30 mins ago -> ready for Priya to Complete!
      duration: 60,
      credits: 3,
      status: 'Booked',
      rated: false,
      ratingValue: null,
    },
    {
      id: 'BK-9002',
      offerId: 'OF-113',
      slotId: 'SL-113-A',
      skillTitle: 'Competitive Algorithms & Graph Mastery',
      mentorId: 'M-1',
      learnerId: 'M-3',
      startTime: isoOffset(26 * hr),
      duration: 60,
      credits: 5,
      status: 'Booked',
      rated: false,
      ratingValue: null,
    },
    {
      id: 'BK-9003',
      offerId: 'OF-106',
      slotId: 'SL-SEED-3',
      skillTitle: 'Executive Public Speaking & Stage Presence',
      mentorId: 'M-4',
      learnerId: 'M-3',
      startTime: isoOffset(-4 * hr),
      duration: 30,
      credits: 1,
      status: 'Completed',
      rated: false,
      ratingValue: null,
    },
  ];

  // Ledger entries matching pre-seeded bookings
  transactions.push(
    {
      id: 'TX-9001-B',
      memberId: 'M-1',
      type: 'Booking',
      amount: -3,
      date: isoOffset(-3 * hr),
      description: 'Booked: Figma Auto-Layout & Design Systems',
      relatedId: 'BK-9001',
    },
    {
      id: 'TX-9002-B',
      memberId: 'M-3',
      type: 'Booking',
      amount: -5,
      date: isoOffset(-2 * hr),
      description: 'Booked: Competitive Algorithms & Graph Mastery',
      relatedId: 'BK-9002',
    },
    {
      id: 'TX-9003-B',
      memberId: 'M-3',
      type: 'Booking',
      amount: -1,
      date: isoOffset(-6 * hr),
      description: 'Booked: Executive Public Speaking & Stage Presence',
      relatedId: 'BK-9003',
    },
    {
      id: 'TX-9003-E',
      memberId: 'M-4',
      type: 'Earning',
      amount: 1,
      date: isoOffset(-3.4 * hr),
      description: 'Taught: Executive Public Speaking & Stage Presence',
      relatedId: 'BK-9003',
    }
  );

  const notifications = [
    {
      id: 'NT-1',
      memberId: 'M-1',
      title: 'Welcome to SkillSwap',
      message: 'You received 10 starting Time Credits. Book your first peer session!',
      time: isoOffset(-5 * day),
      read: false,
    },
    {
      id: 'NT-2',
      memberId: 'M-2',
      title: 'Session Ready to Complete',
      message: 'Aarav Sharma booked Figma Auto-Layout (BK-9001). Mark complete in Mentor Desk to earn 3 credits.',
      time: isoOffset(-1 * hr),
      read: false,
    },
    {
      id: 'NT-3',
      memberId: 'M-3',
      title: 'Rate Your Completed Session',
      message: 'Your session with Sneha Patel (BK-9003) is complete. Leave a 1–5 star rating!',
      time: isoOffset(-3 * hr),
      read: false,
    },
  ];

  return {
    activeMemberId: 'M-1',
    members,
    offers,
    bookings,
    transactions,
    notifications,
  };
}

// ============================================================================
// CENTRALIZED REUSABLE BUSINESS LOGIC FUNCTIONS (SOURCE OF TRUTH)
// ============================================================================

export function calculateWalletBalance(transactions, memberId) {
  const memberTx = transactions.filter((t) => t.memberId === memberId);
  let starting = 0;
  let refunds = 0;
  let earnings = 0;
  let deductions = 0;

  for (const tx of memberTx) {
    if (tx.type === 'Initial Grant') starting += tx.amount;
    else if (tx.type === 'Refund') refunds += tx.amount;
    else if (tx.type === 'Earning') earnings += tx.amount;
    else if (tx.type === 'Booking') deductions += Math.abs(tx.amount);
  }

  const balance = starting + refunds + earnings - deductions;
  return {
    balance,
    starting,
    refunds,
    earnings,
    deductions,
    transactions: [...memberTx].sort((a, b) => new Date(b.date) - new Date(a.date)),
  };
}

export function addTransaction(state, { memberId, type, amount, description, relatedId }) {
  const tx = {
    id: `TX-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
    memberId,
    type,
    amount,
    date: new Date().toISOString(),
    description,
    relatedId,
  };
  return [tx, ...state.transactions];
}

export function validateBooking(state, { learnerId, offerId, slotId, nowMs = Date.now() }) {
  const offer = state.offers.find((o) => o.id === offerId);
  if (!offer) return { valid: false, error: 'Offer not found.' };

  if (offer.mentorId === learnerId) {
    return { valid: false, error: 'Own offer cannot be booked.' };
  }

  const slot = offer.slots.find((s) => s.id === slotId);
  if (!slot || slot.bookedBy) {
    return { valid: false, error: 'Slot unavailable or already booked.' };
  }

  const slotStart = new Date(slot.startTime).getTime();
  if (slotStart <= nowMs) {
    return { valid: false, error: 'Past time slot cannot be booked.' };
  }

  const wallet = calculateWalletBalance(state.transactions, learnerId);
  if (wallet.balance < offer.credits) {
    return { valid: false, error: `Insufficient credits (${wallet.balance} available, ${offer.credits} required).` };
  }

  const activeBookings = state.bookings.filter(
    (b) => b.learnerId === learnerId && b.status === 'Booked'
  );
  if (activeBookings.length >= 3) {
    return { valid: false, error: 'Maximum booking limit reached (3 active bookings).' };
  }

  const slotEnd = slotStart + offer.duration * 60 * 1000;
  const userRelevantBookings = state.bookings.filter(
    (b) =>
      b.status === 'Booked' &&
      (b.learnerId === learnerId || b.mentorId === learnerId)
  );

  for (const existing of userRelevantBookings) {
    const exStart = new Date(existing.startTime).getTime();
    const exEnd = exStart + existing.duration * 60 * 1000;
    if (slotStart < exEnd && slotEnd > exStart) {
      return { valid: false, error: `Overlapping session detected (${existing.skillTitle}).` };
    }
  }

  return { valid: true, offer, slot };
}

export function createBooking(state, { learnerId, offerId, slotId, nowMs = Date.now() }) {
  const check = validateBooking(state, { learnerId, offerId, slotId, nowMs });
  if (!check.valid) {
    return { ok: false, error: check.error, state };
  }

  const { offer, slot } = check;
  const bookingId = `BK-${Math.floor(1000 + Math.random() * 9000)}-${String(Date.now()).slice(-3)}`;

  const updatedOffers = state.offers.map((o) =>
    o.id === offerId
      ? {
          ...o,
          slots: o.slots.map((s) => (s.id === slotId ? { ...s, bookedBy: learnerId } : s)),
        }
      : o
  );

  const newBooking = {
    id: bookingId,
    offerId: offer.id,
    slotId: slot.id,
    skillTitle: offer.title,
    mentorId: offer.mentorId,
    learnerId,
    startTime: slot.startTime,
    duration: offer.duration,
    credits: offer.credits,
    status: 'Booked',
    rated: false,
    ratingValue: null,
  };

  const updatedTransactions = addTransaction(state, {
    memberId: learnerId,
    type: 'Booking',
    amount: -offer.credits,
    description: `Booked: ${offer.title}`,
    relatedId: bookingId,
  });

  const learner = state.members.find((m) => m.id === learnerId);
  const newNotifs = [
    {
      id: `NT-${Date.now()}-1`,
      memberId: learnerId,
      title: 'Booking Confirmed',
      message: `Reserved "${offer.title}" (${bookingId}). ${offer.credits} credits deducted.`,
      time: new Date().toISOString(),
      read: false,
    },
    {
      id: `NT-${Date.now()}-2`,
      memberId: offer.mentorId,
      title: 'New Session Booked',
      message: `${learner?.name || 'A student'} booked "${offer.title}" (${bookingId}).`,
      time: new Date().toISOString(),
      read: false,
    },
    ...state.notifications,
  ];

  return {
    ok: true,
    booking: newBooking,
    state: {
      ...state,
      offers: updatedOffers,
      bookings: [newBooking, ...state.bookings],
      transactions: updatedTransactions,
      notifications: newNotifs,
    },
  };
}

export function calculateRefund(credits, startTimeIso, nowMs = Date.now()) {
  const startMs = new Date(startTimeIso).getTime();
  const diffHours = (startMs - nowMs) / (3600 * 1000);
  if (diffHours >= 2) {
    return { refundAmount: credits, percentage: 100, diffHours };
  }
  return { refundAmount: Math.floor(credits * 0.5), percentage: 50, diffHours };
}

export function cancelBooking(state, bookingId, nowMs = Date.now()) {
  const booking = state.bookings.find((b) => b.id === bookingId);
  if (!booking) return { ok: false, error: 'Booking not found.', state };

  if (booking.status !== 'Booked') {
    return { ok: false, error: 'Session cannot be cancelled (already completed or cancelled).', state };
  }

  // Prevent duplicate refund check
  const alreadyRefunded = state.transactions.some(
    (t) => t.relatedId === bookingId && t.type === 'Refund'
  );
  if (alreadyRefunded) {
    return { ok: false, error: 'Refund already processed for this booking.', state };
  }

  const { refundAmount, percentage } = calculateRefund(booking.credits, booking.startTime, nowMs);

  const updatedBookings = state.bookings.map((b) =>
    b.id === bookingId ? { ...b, status: 'Cancelled' } : b
  );

  // Release slot back to marketplace
  const updatedOffers = state.offers.map((o) =>
    o.id === booking.offerId
      ? {
          ...o,
          slots: o.slots.map((s) => (s.id === booking.slotId ? { ...s, bookedBy: null } : s)),
        }
      : o
  );

  let updatedTransactions = state.transactions;
  if (refundAmount > 0) {
    updatedTransactions = addTransaction(state, {
      memberId: booking.learnerId,
      type: 'Refund',
      amount: refundAmount,
      description: `Refund (${percentage}%): ${booking.skillTitle}`,
      relatedId: bookingId,
    });
  }

  const newNotifs = [
    {
      id: `NT-${Date.now()}-C`,
      memberId: booking.learnerId,
      title: 'Session Cancelled & Refund Processed',
      message: `${booking.skillTitle} cancelled. ${refundAmount} credit(s) refunded (${percentage}%).`,
      time: new Date().toISOString(),
      read: false,
    },
    ...state.notifications,
  ];

  return {
    ok: true,
    refundAmount,
    percentage,
    state: {
      ...state,
      offers: updatedOffers,
      bookings: updatedBookings,
      transactions: updatedTransactions,
      notifications: newNotifs,
    },
  };
}

export function completeSession(state, bookingId, nowMs = Date.now()) {
  const booking = state.bookings.find((b) => b.id === bookingId);
  if (!booking) return { ok: false, error: 'Booking not found.', state };

  if (booking.status === 'Cancelled') {
    return { ok: false, error: 'Cancelled session cannot be completed.', state };
  }
  if (booking.status === 'Completed') {
    return { ok: false, error: 'Session already completed.', state };
  }

  const startMs = new Date(booking.startTime).getTime();
  if (nowMs < startMs) {
    return { ok: false, error: 'Session cannot be completed yet (before start time).', state };
  }

  // Prevent duplicate mentor earning
  const alreadyCredited = state.transactions.some(
    (t) => t.relatedId === bookingId && t.type === 'Earning'
  );
  if (alreadyCredited) {
    return { ok: false, error: 'Mentor earnings already credited.', state };
  }

  const updatedBookings = state.bookings.map((b) =>
    b.id === bookingId ? { ...b, status: 'Completed' } : b
  );

  const updatedTransactions = addTransaction(state, {
    memberId: booking.mentorId,
    type: 'Earning',
    amount: booking.credits,
    description: `Taught: ${booking.skillTitle}`,
    relatedId: bookingId,
  });

  const newNotifs = [
    {
      id: `NT-${Date.now()}-E1`,
      memberId: booking.mentorId,
      title: 'Credits Earned!',
      message: `Completed "${booking.skillTitle}" (${bookingId}). +${booking.credits} credits added.`,
      time: new Date().toISOString(),
      read: false,
    },
    {
      id: `NT-${Date.now()}-E2`,
      memberId: booking.learnerId,
      title: 'Session Completed — Rate Mentor',
      message: `"${booking.skillTitle}" is complete! Rate your mentor 1–5 stars in My Sessions.`,
      time: new Date().toISOString(),
      read: false,
    },
    ...state.notifications,
  ];

  return {
    ok: true,
    earned: booking.credits,
    state: {
      ...state,
      bookings: updatedBookings,
      transactions: updatedTransactions,
      notifications: newNotifs,
    },
  };
}

export function submitRating(state, { bookingId, stars }) {
  const booking = state.bookings.find((b) => b.id === bookingId);
  if (!booking) return { ok: false, error: 'Booking not found.', state };
  if (booking.status !== 'Completed') {
    return { ok: false, error: 'Only completed sessions can be rated.', state };
  }
  if (booking.rated) {
    return { ok: false, error: 'Already rated this session.', state };
  }
  if (stars < 1 || stars > 5) {
    return { ok: false, error: 'Rating must be between 1 and 5 stars.', state };
  }

  const updatedBookings = state.bookings.map((b) =>
    b.id === bookingId ? { ...b, rated: true, ratingValue: stars } : b
  );

  const updatedOffers = state.offers.map((o) =>
    o.id === booking.offerId
      ? {
          ...o,
          ratingSum: Number((o.ratingSum + stars).toFixed(2)),
          ratingCount: o.ratingCount + 1,
        }
      : o
  );

  return {
    ok: true,
    state: {
      ...state,
      bookings: updatedBookings,
      offers: updatedOffers,
    },
  };
}

export function createSkillOffer(state, { mentorId, title, category, level, duration, credits, description, slotTimes, nowMs = Date.now() }) {
  if (!title || !title.trim()) {
    return { ok: false, error: 'Invalid offer: Skill title cannot be empty.', state };
  }
  if (!CATEGORIES.includes(category)) {
    return { ok: false, error: 'Invalid offer: Select a valid category.', state };
  }
  if (!LEVELS.includes(level)) {
    return { ok: false, error: 'Invalid offer: Select a valid skill level.', state };
  }
  const durNum = Number(duration);
  if (!DURATIONS.includes(durNum)) {
    return { ok: false, error: 'Invalid offer: Duration must be 30 or 60 minutes.', state };
  }
  const credNum = Number(credits);
  if (credNum < 1 || credNum > 5 || !Number.isInteger(credNum)) {
    return { ok: false, error: 'Invalid offer: Credits must be between 1 and 5.', state };
  }
  if (!Array.isArray(slotTimes) || slotTimes.length === 0) {
    return { ok: false, error: 'Invalid offer: Add at least one future time slot.', state };
  }

  const validSlots = [];
  for (let i = 0; i < slotTimes.length; i++) {
    const ms = new Date(slotTimes[i]).getTime();
    if (Number.isNaN(ms) || ms <= nowMs) {
      return { ok: false, error: 'Invalid offer: All time slots must be in the future.', state };
    }
    validSlots.push({
      id: `SL-${Date.now()}-${i + 1}`,
      startTime: new Date(ms).toISOString(),
      bookedBy: null,
    });
  }

  const newOffer = {
    id: `OF-${Math.floor(200 + Math.random() * 799)}`,
    mentorId,
    title: title.trim(),
    category,
    level,
    duration: durNum,
    credits: credNum,
    ratingSum: 5.0,
    ratingCount: 1,
    description: description?.trim() || `Hands-on ${level.toLowerCase()} mentoring session on ${title.trim()}.`,
    slots: validSlots,
  };

  return {
    ok: true,
    offer: newOffer,
    state: {
      ...state,
      offers: [newOffer, ...state.offers],
    },
  };
}

export function resetDemoData() {
  const fresh = buildInitialState();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
  } catch (e) {
    // ignore storage errors
  }
  return fresh;
}

// ============================================================================
// 20-POINT AUTOMATED AUDIT SUITE
// ============================================================================
function runFullAuditSuite() {
  const results = [];
  const pushResult = (id, label, passed, detail) => {
    results.push({ id, label, passed, detail });
  };

  let s = buildInitialState();
  const baseNow = Date.now();

  // 1. 12+ Offers
  pushResult(
    1,
    'Marketplace has 12+ realistic offers',
    s.offers.length >= 12,
    `Found ${s.offers.length} offers across ${new Set(s.offers.map((o) => o.category)).size} categories`
  );

  // 2. 10 Initial Credits
  const allStart10 = s.members.every((m) => {
    const grant = s.transactions.find((t) => t.memberId === m.id && t.type === 'Initial Grant');
    return grant && grant.amount === 10;
  });
  pushResult(2, 'Every member starts with 10 credits', allStart10, 'Verified 10 Cr Initial Grant for all 4 members');

  // 3. Wallet Ledger Consistency
  const w1 = calculateWalletBalance(s.transactions, 'M-1');
  pushResult(3, 'Wallet balance matches ledger formula', w1.balance === 7, `10 + 0 + 0 - 3 = ${w1.balance} Cr`);

  // 4. Self-booking blocked
  const selfRes = createBooking(s, { learnerId: 'M-1', offerId: 'OF-101', slotId: 'SL-101-A', nowMs: baseNow });
  pushResult(4, 'Own offer booking blocked', !selfRes.ok, selfRes.error || 'Blocked');

  // 5. Taken slot blocked
  const takenRes = createBooking(s, { learnerId: 'M-2', offerId: 'OF-113', slotId: 'SL-113-A', nowMs: baseNow });
  pushResult(5, 'Already booked slot blocked', !takenRes.ok, takenRes.error || 'Blocked');

  // 6. Past slot blocked
  const pastState = {
    ...s,
    offers: s.offers.map((o) =>
      o.id === 'OF-105'
        ? { ...o, slots: [...o.slots, { id: 'SL-PAST', startTime: new Date(baseNow - 3600000).toISOString(), bookedBy: null }] }
        : o
    ),
  };
  const pastRes = createBooking(pastState, { learnerId: 'M-1', offerId: 'OF-105', slotId: 'SL-PAST', nowMs: baseNow });
  pushResult(6, 'Past time slot blocked', !pastRes.ok, pastRes.error || 'Blocked');

  // 7. Valid booking deducts credits & generates unique ID
  const b1 = createBooking(s, { learnerId: 'M-1', offerId: 'OF-106', slotId: 'SL-106-A', nowMs: baseNow });
  s = b1.state;
  const wAfterB1 = calculateWalletBalance(s.transactions, 'M-1').balance;
  pushResult(7, 'Booking deducts credits & generates ID', b1.ok && wAfterB1 === 6 && Boolean(b1.booking?.id), `ID ${b1.booking?.id}, Balance ${wAfterB1} Cr`);

  // 8. Overlapping session blocked
  const overlapRes = createBooking(s, { learnerId: 'M-1', offerId: 'OF-102', slotId: 'SL-102-A', nowMs: baseNow });
  // Create explicit overlapping slot with SL-106-A (+3h)
  const overlapState = {
    ...s,
    offers: s.offers.map((o) =>
      o.id === 'OF-107'
        ? { ...o, slots: [...o.slots, { id: 'SL-OV', startTime: new Date(baseNow + 3.1 * 3600000).toISOString(), bookedBy: null }] }
        : o
    ),
  };
  const ovCheck = createBooking(overlapState, { learnerId: 'M-1', offerId: 'OF-107', slotId: 'SL-OV', nowMs: baseNow });
  pushResult(8, 'Overlapping session blocked', !ovCheck.ok, ovCheck.error || 'Blocked');

  // 9. Maximum 3 active bookings enforced
  const b2 = createBooking(s, { learnerId: 'M-1', offerId: 'OF-107', slotId: 'SL-107-A', nowMs: baseNow });
  s = b2.state;
  // M-1 now has BK-9001, b1, b2 = 3 active bookings. 4th must fail!
  const b4 = createBooking(s, { learnerId: 'M-1', offerId: 'OF-108', slotId: 'SL-108-A', nowMs: baseNow });
  pushResult(9, '4th active booking blocked (Max 3 rule)', !b4.ok, b4.error || 'Blocked');

  // 10. Insufficient credits blocked
  // M-3 has 4 Cr left (10 - 5 - 1). Booking OF-109 (4 Cr) works, then M-3 has 0 Cr -> OF-106 (1 Cr) must fail
  const m3Book = createBooking(s, { learnerId: 'M-3', offerId: 'OF-109', slotId: 'SL-109-A', nowMs: baseNow });
  const m3Zero = createBooking(m3Book.state, { learnerId: 'M-3', offerId: 'OF-106', slotId: 'SL-106-B', nowMs: baseNow });
  pushResult(10, 'Insufficient credits blocked', !m3Zero.ok, m3Zero.error || 'Blocked');

  // 11. >= 2h cancellation gives 100% refund & releases slot
  const cancelFull = cancelBooking(s, b2.booking.id, baseNow);
  const slotReleased = cancelFull.state.offers.find((o) => o.id === 'OF-107').slots.find((sl) => sl.id === 'SL-107-A').bookedBy === null;
  pushResult(11, '>=2h cancellation gives 100% refund & releases slot', cancelFull.ok && cancelFull.refundAmount === 1 && slotReleased, `Refunded ${cancelFull.refundAmount} Cr, Slot released: ${slotReleased}`);
  s = cancelFull.state;

  // 12. < 2h cancellation gives 50% refund rounded down (3 Cr -> 1 Cr)
  const bookShort = createBooking(s, { learnerId: 'M-3', offerId: 'OF-102', slotId: 'SL-102-A', nowMs: baseNow });
  const cancelHalf = cancelBooking(bookShort.state, bookShort.booking.id, baseNow);
  pushResult(12, '<2h cancellation gives 50% refund rounded down', cancelHalf.ok && cancelHalf.refundAmount === 1, `3 Cr session cancelled 1.2h prior -> ${cancelHalf.refundAmount} Cr refunded`);

  // 13. Duplicate refund prevented
  const dupCancel = cancelBooking(cancelHalf.state, bookShort.booking.id, baseNow);
  pushResult(13, 'Duplicate refund prevented', !dupCancel.ok, dupCancel.error || 'Blocked');

  // 14. Mentor cannot complete before start time
  const earlyComp = completeSession(s, b1.booking.id, baseNow);
  pushResult(14, 'Cannot complete session before start time', !earlyComp.ok, earlyComp.error || 'Blocked');

  // 15. Mentor completes started session & earns credits
  const priyaBefore = calculateWalletBalance(s.transactions, 'M-2').balance;
  const compOk = completeSession(s, 'BK-9001', baseNow);
  const priyaAfter = calculateWalletBalance(compOk.state.transactions, 'M-2').balance;
  pushResult(15, 'Mentor earns credits upon completion', compOk.ok && priyaAfter - priyaBefore === 3, `Priya wallet: ${priyaBefore} -> ${priyaAfter} Cr`);
  s = compOk.state;

  // 16. Duplicate completion/earning prevented
  const dupComp = completeSession(s, 'BK-9001', baseNow);
  pushResult(16, 'Duplicate completion & earnings prevented', !dupComp.ok, dupComp.error || 'Blocked');

  // 17. Completed session cannot be cancelled
  const cancelDone = cancelBooking(s, 'BK-9001', baseNow);
  pushResult(17, 'Completed session cannot be cancelled', !cancelDone.ok, cancelDone.error || 'Blocked');

  // 18. Rating updates offer average & blocks duplicate rating
  const offerBefore = s.offers.find((o) => o.id === 'OF-106');
  const avgBefore = offerBefore.ratingSum / offerBefore.ratingCount;
  const rateOk = submitRating(s, { bookingId: 'BK-9003', stars: 5 });
  const offerAfter = rateOk.state.offers.find((o) => o.id === 'OF-106');
  const avgAfter = offerAfter.ratingSum / offerAfter.ratingCount;
  const dupRate = submitRating(rateOk.state, { bookingId: 'BK-9003', stars: 4 });
  pushResult(18, 'Rating updates average & blocks duplicate rating', rateOk.ok && avgAfter >= avgBefore && !dupRate.ok, `Avg: ${avgBefore.toFixed(2)} -> ${avgAfter.toFixed(2)}`);

  // 19. Invalid mentor offer rejected
  const badOffer = createSkillOffer(s, {
    mentorId: 'M-1',
    title: '',
    category: 'Programming',
    level: 'Beginner',
    duration: 45,
    credits: 8,
    slotTimes: [],
  });
  pushResult(19, 'Invalid mentor offer rejected', !badOffer.ok, badOffer.error || 'Rejected');

  // 20. Valid mentor offer created & added to marketplace
  const goodOffer = createSkillOffer(s, {
    mentorId: 'M-1',
    title: 'Rust Systems Fundamentals',
    category: 'Programming',
    level: 'Intermediate',
    duration: 60,
    credits: 3,
    slotTimes: [new Date(baseNow + 48 * 3600000).toISOString()],
  });
  pushResult(20, 'Valid mentor offer saved to marketplace', goodOffer.ok && goodOffer.state.offers.length === s.offers.length + 1, `Created ${goodOffer.offer?.id}`);

  return results;
}

// ============================================================================
// UTILITY HELPERS
// ============================================================================
function formatDateTime(iso) {
  const d = new Date(iso);
  return d.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function getOfferAverage(offer) {
  if (!offer || !offer.ratingCount) return '5.0';
  return (offer.ratingSum / offer.ratingCount).toFixed(1);
}

// ============================================================================
// 3D COMPONENTS (THREE.JS HERO + TILT CARDS + FLIP COIN)
// ============================================================================
function Hero3DStage() {
  const mountRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    if (isMobile || !mountRef.current) return;
    const container = mountRef.current;
    const width = container.clientWidth || 460;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.2, 7.2);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Zero-Blue Lighting: Cream, Lavender, Royal Purple & Peach
    const ambientLight = new THREE.AmbientLight(0xfff9f0, 1.35);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xc8b5f5, 2.2);
    dirLight1.position.set(5, 6, 6);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xf4c9b6, 1.6);
    dirLight2.position.set(-5, -3, 4);
    scene.add(dirLight2);

    // Central Knowledge Exchange Torus Knot
    const knotGeo = new THREE.TorusKnotGeometry(1.35, 0.42, 120, 24);
    const knotMat = new THREE.MeshStandardMaterial({
      color: 0x7652d6,
      roughness: 0.25,
      metalness: 0.35,
    });
    const knot = new THREE.Mesh(knotGeo, knotMat);
    scene.add(knot);

    // Orbiting Gold & Velvet Credit Coins
    const coinGeo = new THREE.CylinderGeometry(0.45, 0.45, 0.11, 32);
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xf5b841,
      roughness: 0.28,
      metalness: 0.65,
    });
    const mintMat = new THREE.MeshStandardMaterial({
      color: 0xb8dccb,
      roughness: 0.3,
      metalness: 0.25,
    });

    const orbitGroup = new THREE.Group();
    const coin1 = new THREE.Mesh(coinGeo, goldMat);
    coin1.position.set(2.45, 0.9, 0.5);
    coin1.rotation.x = Math.PI / 3;

    const coin2 = new THREE.Mesh(coinGeo, goldMat);
    coin2.position.set(-2.35, -0.8, 0.8);
    coin2.rotation.z = Math.PI / 4;

    const gemGeo = new THREE.OctahedronGeometry(0.46, 0);
    const gem = new THREE.Mesh(gemGeo, mintMat);
    gem.position.set(-1.95, 1.45, -0.4);

    const bookGeo = new THREE.BoxGeometry(0.78, 0.55, 0.18);
    const peachMat = new THREE.MeshStandardMaterial({
      color: 0xf4c9b6,
      roughness: 0.35,
      metalness: 0.15,
    });
    const book = new THREE.Mesh(bookGeo, peachMat);
    book.position.set(2.1, -1.3, 0.4);

    orbitGroup.add(coin1, coin2, gem, book);
    scene.add(orbitGroup);

    let mouseX = 0;
    let mouseY = 0;
    const onMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.9;
      mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.9;
    };
    container.addEventListener('mousemove', onMouseMove);

    let animId;
    const clock = new THREE.Clock();
    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      knot.rotation.x = t * 0.28 + mouseY * 0.6;
      knot.rotation.y = t * 0.36 + mouseX * 0.6;
      knot.position.y = Math.sin(t * 1.4) * 0.14;

      orbitGroup.rotation.y = t * 0.32;
      coin1.rotation.y = t * 1.5;
      coin2.rotation.x = t * 1.4;
      gem.rotation.y = t * 1.1;
      book.rotation.z = Math.sin(t * 1.2) * 0.25;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      container.removeEventListener('mousemove', onMouseMove);
      renderer.dispose();
    };
  }, [isMobile]);

  if (isMobile) {
    return (
      <div className="relative mx-auto flex h-64 w-64 items-center justify-center rounded-3xl border border-[#C8B5F5] bg-gradient-to-br from-[#F0EAFE] via-[#FFF9F0] to-[#F4C9B6]/40 shadow-xl">
        <div className="animate-float-slow flex h-28 w-28 items-center justify-center rounded-3xl bg-gradient-to-br from-[#7652D6] to-[#51359B] text-white shadow-2xl">
          <Sparkles className="h-12 w-12" />
        </div>
        <div className="animate-float-reverse absolute -top-3 -right-3 rounded-2xl border border-[#C8B5F5] bg-white px-3 py-2 text-xs font-bold text-[#51359B] shadow-md">
          +10 Time Credits
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-[420px] w-full">
      <div ref={mountRef} className="h-full w-full cursor-grab active:cursor-grabbing" />
      {/* Floating Skill Cards around the 3D Stage */}
      <div className="animate-float-slow pointer-events-none absolute top-4 left-2 rounded-2xl border border-[#C8B5F5] bg-white/95 px-4 py-3 shadow-lg backdrop-blur-md">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F0EAFE] text-[#7652D6]">
            <Coins className="h-4 w-4" />
          </div>
          <div>
            <p className="text-xs font-bold text-[#29243A]">1 Hour Taught</p>
            <p className="font-mono-code text-xs font-semibold text-[#7652D6]">+3 Time Credits</p>
          </div>
        </div>
      </div>

      <div className="animate-float-reverse pointer-events-none absolute right-2 bottom-6 rounded-2xl border border-[#B8DCCB] bg-[#FFF9F0]/95 px-4 py-3 shadow-lg backdrop-blur-md">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#B8DCCB]/45 text-[#29243A]">
            <BookOpen className="h-4 w-4" />
          </div>
          <div>
            <p className="text-xs font-bold text-[#29243A]">Zero Cash Needed</p>
            <p className="text-xs text-[#29243A]/70">Peer-to-Peer Mastery</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Tilt3DCard({ children, className = '', onClick }) {
  const [transform, setTransform] = useState('perspective(900px) rotateX(0deg) rotateY(0deg)');

  const handleMouseMove = (e) => {
    if (window.innerWidth < 768) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTransform(
      `perspective(900px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) translateY(-3px)`
    );
  };

  const handleMouseLeave = () => {
    setTransform('perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)');
  };

  return (
    <div
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform, transition: 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1)' }}
      className={className}
    >
      {children}
    </div>
  );
}

function AnimatedCreditCounter({ value }) {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    let start = display;
    const diff = value - start;
    if (diff === 0) return;
    const steps = 16;
    let step = 0;
    const timer = setInterval(() => {
      step += 1;
      setDisplay(Math.round(start + (diff * step) / steps));
      if (step >= steps) {
        setDisplay(value);
        clearInterval(timer);
      }
    }, 22);
    return () => clearInterval(timer);
  }, [value]);

  return <span className="font-mono-code">{display}</span>;
}

function Wallet3DCoin({ balance }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      onClick={() => setFlipped((f) => !f)}
      title="Click to flip 3D Time Credit Coin"
      className="perspective-1000 mx-auto h-36 w-36 cursor-pointer select-none"
    >
      <div
        style={{
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          transition: 'transform 600ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="preserve-3d relative h-full w-full"
      >
        {/* Front */}
        <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-full border-4 border-[#F5B841] bg-gradient-to-br from-[#F5B841] via-[#F4C9B6] to-[#7652D6] text-white shadow-xl">
          <span className="text-[10px] font-bold tracking-widest uppercase opacity-90">Time Credit</span>
          <span className="font-mono-code text-3xl font-extrabold">{balance}</span>
          <span className="text-[10px] font-semibold">Tap to Flip</span>
        </div>
        {/* Back */}
        <div
          style={{ transform: 'rotateY(180deg)' }}
          className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-full border-4 border-[#C8B5F5] bg-gradient-to-br from-[#51359B] to-[#7652D6] p-3 text-center text-white shadow-xl"
        >
          <Sparkles className="mb-1 h-6 w-6 text-[#F5B841]" />
          <span className="text-[11px] font-bold leading-tight">1 Credit = 1 Skill Unit</span>
          <span className="mt-1 text-[9px] text-[#F0EAFE]">Verified Ledger</span>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION
// ============================================================================
export default function App() {
  const [appState, setAppState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed.members) && Array.isArray(parsed.offers)) {
          return parsed;
        }
      }
    } catch (e) {
      // fallback to initial state
    }
    return buildInitialState();
  });

  const [rollNumber, setRollNumber] = useState(() => {
    try {
      return localStorage.getItem(ROLL_STORAGE_KEY) || '[ENTER YOUR ROLL NUMBER]';
    } catch (e) {
      return '[ENTER YOUR ROLL NUMBER]';
    }
  });
  const [editingRoll, setEditingRoll] = useState(false);
  const [rollDraft, setRollDraft] = useState(rollNumber);

  // Navigation: 'landing' | 'overview' | 'marketplace' | 'skill-details' | 'wallet' | 'sessions' | 'mentor' | 'profile' | 'notifications'
  const [activePage, setActivePage] = useState('landing');
  const [selectedOfferId, setSelectedOfferId] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Toast Notification
  const [toast, setToast] = useState(null);
  const showToast = (type, message) => {
    setToast({ type, message, id: Date.now() });
    setTimeout(() => {
      setToast((prev) => (prev && prev.message === message ? null : prev));
    }, 4200);
  };

  // Persist to LocalStorage automatically
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
    } catch (e) {
      // ignore storage quota errors
    }
  }, [appState]);

  const saveRollNumber = () => {
    const clean = rollDraft.trim() || '[ENTER YOUR ROLL NUMBER]';
    setRollNumber(clean);
    setEditingRoll(false);
    try {
      localStorage.setItem(ROLL_STORAGE_KEY, clean);
    } catch (e) {
      // ignore
    }
  };

  const activeMember = useMemo(
    () => appState.members.find((m) => m.id === appState.activeMemberId) || appState.members[0],
    [appState]
  );

  const walletInfo = useMemo(
    () => calculateWalletBalance(appState.transactions, activeMember.id),
    [appState.transactions, activeMember.id]
  );

  const unreadNotifCount = useMemo(
    () => appState.notifications.filter((n) => n.memberId === activeMember.id && !n.read).length,
    [appState.notifications, activeMember.id]
  );

  // ==========================================================================
  // MARKETPLACE FILTER & SORT STATE
  // ==========================================================================
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [levelFilter, setLevelFilter] = useState('All');
  const [sortBy, setSortBy] = useState('default');

  const filteredOffers = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    let list = appState.offers.filter((offer) => {
      const mentor = appState.members.find((m) => m.id === offer.mentorId);
      const matchesSearch =
        !q ||
        offer.title.toLowerCase().includes(q) ||
        (mentor && mentor.name.toLowerCase().includes(q));
      const matchesCat = categoryFilter === 'All' || offer.category === categoryFilter;
      const matchesLvl = levelFilter === 'All' || offer.level === levelFilter;
      return matchesSearch && matchesCat && matchesLvl;
    });

    if (sortBy === 'cost-asc') {
      list = [...list].sort((a, b) => a.credits - b.credits);
    } else if (sortBy === 'cost-desc') {
      list = [...list].sort((a, b) => b.credits - a.credits);
    } else if (sortBy === 'rating-desc') {
      list = [...list].sort((a, b) => b.ratingSum / b.ratingCount - a.ratingSum / a.ratingCount);
    }
    return list;
  }, [appState.offers, appState.members, searchQuery, categoryFilter, levelFilter, sortBy]);

  // ==========================================================================
  // BOOKING MODAL STATE
  // ==========================================================================
  const [bookingModalOffer, setBookingModalOffer] = useState(null);
  const [selectedSlotId, setSelectedSlotId] = useState('');

  const openBookingModal = (offer) => {
    if (offer.mentorId === activeMember.id) {
      showToast('error', 'Own offer cannot be booked.');
      return;
    }
    const available = offer.slots.filter((s) => !s.bookedBy);
    if (available.length === 0) {
      showToast('error', 'This offer is Fully Booked.');
      return;
    }
    setBookingModalOffer(offer);
    setSelectedSlotId(available[0].id);
  };

  const handleConfirmBooking = () => {
    if (!bookingModalOffer || !selectedSlotId) return;
    const res = createBooking(appState, {
      learnerId: activeMember.id,
      offerId: bookingModalOffer.id,
      slotId: selectedSlotId,
    });
    if (!res.ok) {
      showToast('error', res.error);
      return;
    }
    setAppState(res.state);
    setBookingModalOffer(null);
    showToast('success', `Booking confirmed (${res.booking.id})! ${res.booking.credits} credits deducted.`);
  };

  // ==========================================================================
  // MY SESSIONS (TABS, CALENDAR, CANCELLATION & RATING)
  // ==========================================================================
  const [sessionTab, setSessionTab] = useState('Booked');
  const [sessionViewMode, setSessionViewMode] = useState('list'); // 'list' | 'calendar'
  const [ratingModalBooking, setRatingModalBooking] = useState(null);
  const [ratingStars, setRatingStars] = useState(5);

  const myLearnerBookings = useMemo(
    () => appState.bookings.filter((b) => b.learnerId === activeMember.id),
    [appState.bookings, activeMember.id]
  );

  const handleCancelSession = (bookingId) => {
    const res = cancelBooking(appState, bookingId);
    if (!res.ok) {
      showToast('error', res.error);
      return;
    }
    setAppState(res.state);
    showToast('success', `Session cancelled. Refund processed: ${res.refundAmount} credit(s) (${res.percentage}%).`);
  };

  const handleSubmitRating = () => {
    if (!ratingModalBooking) return;
    const res = submitRating(appState, {
      bookingId: ratingModalBooking.id,
      stars: ratingStars,
    });
    if (!res.ok) {
      showToast('error', res.error);
      return;
    }
    setAppState(res.state);
    setRatingModalBooking(null);
    showToast('success', `Rating submitted (${ratingStars} ★)! Mentor rating updated.`);
  };

  // ==========================================================================
  // MENTOR DESK (CREATE OFFER + MANAGE & COMPLETE BOOKINGS)
  // ==========================================================================
  const [offerTitle, setOfferTitle] = useState('');
  const [offerCategory, setOfferCategory] = useState(CATEGORIES[0]);
  const [offerLevel, setOfferLevel] = useState('Beginner');
  const [offerDuration, setOfferDuration] = useState(60);
  const [offerCredits, setOfferCredits] = useState(2);
  const [offerDesc, setOfferDesc] = useState('');
  const [newSlotInput, setNewSlotInput] = useState('');
  const [draftSlots, setDraftSlots] = useState([]);

  const addDraftSlot = () => {
    if (!newSlotInput) return;
    const ms = new Date(newSlotInput).getTime();
    if (Number.isNaN(ms) || ms <= Date.now()) {
      showToast('error', 'Past time slot: Please choose a future date and time.');
      return;
    }
    setDraftSlots((prev) => [...prev, new Date(ms).toISOString()]);
    setNewSlotInput('');
  };

  const handleCreateOffer = (e) => {
    e.preventDefault();
    const res = createSkillOffer(appState, {
      mentorId: activeMember.id,
      title: offerTitle,
      category: offerCategory,
      level: offerLevel,
      duration: offerDuration,
      credits: offerCredits,
      description: offerDesc,
      slotTimes: draftSlots,
    });
    if (!res.ok) {
      showToast('error', res.error);
      return;
    }
    setAppState(res.state);
    setOfferTitle('');
    setOfferDesc('');
    setDraftSlots([]);
    showToast('success', `Offer created (${res.offer.id}) and published to Marketplace!`);
  };

  const mentorBookings = useMemo(() => {
    return appState.bookings
      .filter((b) => b.mentorId === activeMember.id)
      .sort((a, b) => new Date(a.startTime) - new Date(b.startTime));
  }, [appState.bookings, activeMember.id]);

  const handleCompleteMentorSession = (bookingId) => {
    const res = completeSession(appState, bookingId);
    if (!res.ok) {
      showToast('error', res.error);
      return;
    }
    setAppState(res.state);
    showToast('success', `Session completed! +${res.earned} credits earned in your wallet.`);
  };

  // ==========================================================================
  // RESET DEMO DATA & AUDIT MODAL
  // ==========================================================================
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [auditModalResults, setAuditModalResults] = useState(null);

  const handleConfirmReset = () => {
    const fresh = resetDemoData();
    setAppState(fresh);
    setConfirmResetOpen(false);
    showToast('success', 'Demo data restored! All members reset to 10 credits.');
  };

  // CSV Transaction Export
  const handleExportCSV = () => {
    const headers = ['Transaction ID', 'Date', 'Type', 'Amount', 'Description', 'Related ID'];
    const rows = walletInfo.transactions.map((t) => [
      t.id,
      t.date,
      t.type,
      t.amount,
      `"${t.description.replace(/"/g, '""')}"`,
      t.relatedId,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `skillswap_wallet_${activeMember.name.replace(/\s+/g, '_')}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('success', 'Wallet ledger exported to CSV.');
  };

  const navItems = [
    { id: 'overview', label: 'Overview', icon: Sparkles },
    { id: 'marketplace', label: 'Marketplace', icon: Compass },
    { id: 'wallet', label: 'My Wallet', icon: Wallet },
    { id: 'sessions', label: 'My Sessions', icon: Calendar },
    { id: 'mentor', label: 'Mentor Desk', icon: Award },
    { id: 'profile', label: 'My Profile', icon: User },
  ];

  // ==========================================================================
  // LANDING PAGE VIEW (PUBLIC, NO LOGIN REQUIRED)
  // ==========================================================================
  if (activePage === 'landing') {
    return (
      <div className="skillswap-canvas-bg min-h-screen text-[#29243A]">
        {/* Top Navbar */}
        <header className="sticky top-0 z-30 border-b border-[#C8B5F5]/60 bg-[#FBFAF7]/85 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7652D6] to-[#51359B] text-white shadow-md">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <span className="text-xl font-extrabold tracking-tight text-[#29243A]">SkillSwap</span>
                <span className="ml-2 hidden rounded-full bg-[#F0EAFE] px-2.5 py-0.5 text-[11px] font-bold text-[#7652D6] sm:inline-block">
                  Time-Credit Economy
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setActivePage('marketplace')}
                className="hidden rounded-xl px-4 py-2 text-sm font-semibold text-[#51359B] transition hover:bg-[#F0EAFE] sm:inline-flex"
              >
                Explore Skills
              </button>
              <button
                onClick={() => setActivePage('overview')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#7652D6] px-5 py-2.5 text-sm font-bold text-white shadow-md transition hover:bg-[#51359B]"
              >
                Launch Dashboard <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </header>

        {/* Mandatory Roll Number Banner */}
        <div className="border-b border-[#C8B5F5]/50 bg-[#FFF9F0]">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2.5 sm:px-8">
            <div className="flex items-center gap-2 text-sm font-bold text-[#51359B]">
              <ShieldCheck className="h-4 w-4 text-[#7652D6]" />
              {!editingRoll ? (
                <>
                  <span>Roll Number: {rollNumber}</span>
                  <button
                    onClick={() => {
                      setRollDraft(rollNumber);
                      setEditingRoll(true);
                    }}
                    className="ml-1 inline-flex items-center gap-1 rounded-lg bg-[#F0EAFE] px-2 py-0.5 text-xs font-semibold text-[#7652D6] hover:bg-[#C8B5F5]/50"
                  >
                    <Edit3 className="h-3 w-3" /> Edit
                  </button>
                </>
              ) : (
                <div className="flex items-center gap-2">
                  <span>Roll Number:</span>
                  <input
                    value={rollDraft}
                    onChange={(e) => setRollDraft(e.target.value)}
                    className="rounded-lg border border-[#7652D6] bg-white px-2.5 py-1 text-xs font-semibold text-[#29243A] focus:outline-none"
                  />
                  <button
                    onClick={saveRollNumber}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#7652D6] px-2.5 py-1 text-xs font-bold text-white"
                  >
                    <Check className="h-3 w-3" /> Save
                  </button>
                </div>
              )}
            </div>
            <span className="text-xs font-medium text-[#29243A]/70">
              No sign-in required • Instant demo member switching enabled
            </span>
          </div>
        </div>

        {/* Hero Section */}
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-8 lg:py-20">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C8B5F5] bg-[#F0EAFE] px-4 py-1.5 text-xs font-bold text-[#51359B]">
                <Sparkles className="h-3.5 w-3.5 text-[#7652D6]" />
                Your Skills Have Value. Exchange Them.
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight text-[#29243A] sm:text-5xl lg:text-6xl">
                Teach Skills.{' '}
                <span className="font-serif-accent font-normal italic text-[#7652D6]">
                  Exchange Knowledge.
                </span>{' '}
                Grow Together.
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-[#29243A]/80 sm:text-lg">
                SkillSwap replaces tuition fees with a fair peer-to-peer Time Credit ledger. Start with{' '}
                <strong className="font-bold text-[#51359B]">10 free credits</strong>, book 1-on-1 live mentoring
                across 12 disciplines, and earn credits whenever you teach.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => setActivePage('overview')}
                  className="inline-flex items-center gap-2 rounded-2xl bg-[#7652D6] px-7 py-4 text-base font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#51359B]"
                >
                  Open Student Dashboard <ChevronRight className="h-5 w-5" />
                </button>
                <button
                  onClick={() => setActivePage('marketplace')}
                  className="inline-flex items-center gap-2 rounded-2xl border border-[#C8B5F5] bg-white px-7 py-4 text-base font-bold text-[#51359B] shadow-sm transition hover:bg-[#F0EAFE]"
                >
                  Browse {appState.offers.length} Skill Offers
                </button>
              </div>

              {/* Demo Switcher Preview */}
              <div className="rounded-2xl border border-[#C8B5F5]/70 bg-white/90 p-4 shadow-sm">
                <p className="mb-2.5 text-xs font-bold tracking-wider text-[#51359B] uppercase">
                  Instant Demo Persona Preview (Click to Enter As):
                </p>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {appState.members.map((m) => {
                    const bal = calculateWalletBalance(appState.transactions, m.id).balance;
                    return (
                      <button
                        key={m.id}
                        onClick={() => {
                          setAppState((prev) => ({ ...prev, activeMemberId: m.id }));
                          setActivePage('overview');
                        }}
                        className="flex flex-col items-start rounded-xl border border-[#C8B5F5]/60 bg-[#FBFAF7] p-2.5 text-left transition hover:border-[#7652D6] hover:bg-[#F0EAFE]"
                      >
                        <span className="text-xs font-bold text-[#29243A]">{m.name}</span>
                        <span className="font-mono-code mt-0.5 text-[11px] font-semibold text-[#7652D6]">
                          {bal} Credits
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <Hero3DStage />
            </div>
          </div>

          {/* 3-Step Value Cards */}
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            <Tilt3DCard className="rounded-3xl border border-[#C8B5F5]/70 bg-white p-7 shadow-sm">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F0EAFE] text-[#7652D6]">
                <Coins className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-extrabold text-[#29243A]">1. Start with 10 Credits</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#29243A]/75">
                Every student begins with 10 verified ledger credits—no credit card or payment gateway needed.
              </p>
            </Tilt3DCard>

            <Tilt3DCard className="rounded-3xl border border-[#B8DCCB] bg-[#FFF9F0] p-7 shadow-sm">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#B8DCCB]/45 text-[#29243A]">
                <Calendar className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-extrabold text-[#29243A]">2. Book Verified Slots</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#29243A]/75">
                Pick 30 or 60-minute sessions across 12 categories with smart conflict protection and fair refunds.
              </p>
            </Tilt3DCard>

            <Tilt3DCard className="rounded-3xl border border-[#F4C9B6] bg-white p-7 shadow-sm">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F4C9B6]/45 text-[#51359B]">
                <Award className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-extrabold text-[#29243A]">3. Teach & Replenish</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#29243A]/75">
                Publish your own skill offers on Mentor Desk, complete sessions, and earn credits to learn more.
              </p>
            </Tilt3DCard>
          </div>
        </section>
      </div>
    );
  }

  // ==========================================================================
  // DASHBOARD SHELL (ALL 8 AUTHENTICATED-STYLE VIEWS)
  // ==========================================================================
  const selectedOffer = appState.offers.find((o) => o.id === selectedOfferId);

  return (
    <div className="skillswap-canvas-bg min-h-screen text-[#29243A]">
      {/* Global Toast */}
      {toast && (
        <div
          className={`fixed right-4 bottom-5 z-50 flex max-w-md items-center gap-3 rounded-2xl border px-4 py-3.5 shadow-xl transition-all ${
            toast.type === 'error'
              ? 'border-[#F4C9B6] bg-[#FFF9F0] text-[#51359B]'
              : 'border-[#B8DCCB] bg-white text-[#29243A]'
          }`}
        >
          {toast.type === 'error' ? (
            <AlertCircle className="h-5 w-5 shrink-0 text-[#7652D6]" />
          ) : (
            <CheckCircle2 className="h-5 w-5 shrink-0 text-[#51359B]" />
          )}
          <span className="text-sm font-semibold">{toast.message}</span>
          <button onClick={() => setToast(null)} className="ml-auto text-[#29243A]/50 hover:text-[#29243A]">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <div className="flex min-h-screen">
        {/* Desktop Sidebar */}
        <aside className="hidden w-72 shrink-0 flex-col justify-between border-r border-[#C8B5F5]/60 bg-white/95 p-5 lg:flex">
          <div>
            {/* Brand */}
            <div
              onClick={() => setActivePage('landing')}
              className="mb-6 flex cursor-pointer items-center gap-3 rounded-2xl p-2 transition hover:bg-[#F0EAFE]"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7652D6] to-[#51359B] text-white shadow">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <p className="text-lg font-extrabold leading-none text-[#29243A]">SkillSwap</p>
                <p className="mt-1 text-[11px] font-semibold text-[#7652D6]">← Back to 3D Home</p>
              </div>
            </div>

            {/* Active Member Switcher */}
            <div className="mb-6 rounded-2xl border border-[#C8B5F5] bg-[#FFF9F0] p-3.5">
              <label className="mb-1.5 block text-[10px] font-extrabold tracking-wider text-[#51359B] uppercase">
                Active Demo Member
              </label>
              <select
                value={activeMember.id}
                onChange={(e) => {
                  setAppState((prev) => ({ ...prev, activeMemberId: e.target.value }));
                  showToast('success', `Switched profile to ${appState.members.find((m) => m.id === e.target.value)?.name}`);
                }}
                className="w-full rounded-xl border border-[#C8B5F5] bg-white px-3 py-2 text-sm font-bold text-[#29243A] focus:border-[#7652D6] focus:outline-none"
              >
                {appState.members.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name} ({calculateWalletBalance(appState.transactions, m.id).balance} Cr)
                  </option>
                ))}
              </select>
              <div className="mt-2.5 flex items-center justify-between text-xs">
                <span className="text-[#29243A]/70">Wallet Balance:</span>
                <span className="rounded-lg bg-[#F0EAFE] px-2 py-0.5 font-bold text-[#51359B]">
                  <AnimatedCreditCounter value={walletInfo.balance} /> Credits
                </span>
              </div>
            </div>

            {/* Primary Navigation */}
            <nav className="space-y-1.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActivePage(item.id)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-bold transition ${
                      isActive
                        ? 'bg-[#7652D6] text-white shadow-md'
                        : 'text-[#29243A]/80 hover:bg-[#F0EAFE] hover:text-[#51359B]'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}

              <button
                onClick={() => setActivePage('notifications')}
                className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-bold transition ${
                  activePage === 'notifications'
                    ? 'bg-[#7652D6] text-white shadow-md'
                    : 'text-[#29243A]/80 hover:bg-[#F0EAFE] hover:text-[#51359B]'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Bell className="h-4 w-4" />
                  Notifications
                </span>
                {unreadNotifCount > 0 && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-extrabold ${
                      activePage === 'notifications' ? 'bg-white text-[#7652D6]' : 'bg-[#F4C9B6] text-[#29243A]'
                    }`}
                  >
                    {unreadNotifCount}
                  </span>
                )}
              </button>
            </nav>
          </div>

          {/* Bottom Tools: Audit & Reset Demo Data */}
          <div className="space-y-2 border-t border-[#C8B5F5]/50 pt-4">
            <button
              onClick={() => setAuditModalResults(runFullAuditSuite())}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#B8DCCB] bg-[#B8DCCB]/25 px-3 py-2 text-xs font-bold text-[#29243A] transition hover:bg-[#B8DCCB]/45"
            >
              <ShieldCheck className="h-4 w-4 text-[#51359B]" />
              Run 20-Point Audit
            </button>
            <button
              onClick={() => setConfirmResetOpen(true)}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#F4C9B6] bg-[#FFF9F0] px-3 py-2 text-xs font-bold text-[#51359B] transition hover:bg-[#F4C9B6]/35"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Demo Data
            </button>
          </div>
        </aside>

        {/* Main Content Column */}
        <div className="flex flex-1 flex-col">
          {/* Mobile Header */}
          <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#C8B5F5]/60 bg-white/95 px-4 py-3 backdrop-blur-md lg:hidden">
            <div className="flex items-center gap-2.5">
              <button
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="rounded-xl border border-[#C8B5F5] p-2 text-[#51359B]"
              >
                <Menu className="h-5 w-5" />
              </button>
              <span onClick={() => setActivePage('landing')} className="cursor-pointer text-lg font-extrabold text-[#29243A]">
                SkillSwap
              </span>
            </div>

            <div className="flex items-center gap-2">
              <select
                value={activeMember.id}
                onChange={(e) => setAppState((prev) => ({ ...prev, activeMemberId: e.target.value }))}
                className="rounded-xl border border-[#C8B5F5] bg-[#FFF9F0] px-2.5 py-1.5 text-xs font-bold text-[#29243A]"
              >
                {appState.members.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name.split(' ')[0]} ({calculateWalletBalance(appState.transactions, m.id).balance} Cr)
                  </option>
                ))}
              </select>
              <button
                onClick={() => setActivePage('notifications')}
                className="relative rounded-xl bg-[#F0EAFE] p-2 text-[#51359B]"
              >
                <Bell className="h-4 w-4" />
                {unreadNotifCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#7652D6] text-[10px] font-bold text-white">
                    {unreadNotifCount}
                  </span>
                )}
              </button>
            </div>
          </header>

          {/* Mobile Drawer */}
          {mobileMenuOpen && (
            <div className="border-b border-[#C8B5F5] bg-white p-4 lg:hidden">
              <div className="grid grid-cols-2 gap-2">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActivePage(item.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-bold ${
                        activePage === item.id ? 'bg-[#7652D6] text-white' : 'bg-[#F0EAFE]/60 text-[#29243A]'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </button>
                  );
                })}
                <button
                  onClick={() => {
                    setAuditModalResults(runFullAuditSuite());
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-2 rounded-xl bg-[#B8DCCB]/35 px-3 py-2.5 text-xs font-bold text-[#29243A]"
                >
                  <ShieldCheck className="h-4 w-4" /> 20-Point Audit
                </button>
                <button
                  onClick={() => {
                    setConfirmResetOpen(true);
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-2 rounded-xl bg-[#FFF9F0] px-3 py-2.5 text-xs font-bold text-[#51359B]"
                >
                  <RotateCcw className="h-4 w-4" /> Reset Demo
                </button>
              </div>
            </div>
          )}

          {/* Page Container */}
          <main key={`${activePage}-${activeMember.id}`} className="animate-page-enter mx-auto w-full max-w-6xl flex-1 p-4 sm:p-8">
            {/* ================================================================
                PAGE: OVERVIEW (DASHBOARD)
               ================================================================ */}
            {activePage === 'overview' && (
              <div className="space-y-8">
                {/* Welcome Header */}
                <div className="flex flex-col justify-between gap-4 rounded-3xl border border-[#C8B5F5] bg-gradient-to-r from-[#51359B] via-[#7652D6] to-[#8E6CE6] p-6 text-white shadow-lg sm:flex-row sm:items-center sm:p-8">
                  <div>
                    <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-[#F0EAFE]">
                      {activeMember.department} • {activeMember.role}
                    </span>
                    <h1 className="mt-2 text-2xl font-extrabold sm:text-3xl">
                      Welcome back, {activeMember.name}
                    </h1>
                    <p className="mt-1 text-sm text-[#F0EAFE]">
                      Your skills have value. Exchange knowledge and keep your ledger balanced.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <button
                      onClick={() => setActivePage('marketplace')}
                      className="rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-[#51359B] shadow transition hover:bg-[#FFF9F0]"
                    >
                      Book a Skill
                    </button>
                    <button
                      onClick={() => setActivePage('mentor')}
                      className="rounded-xl border border-white/40 bg-white/15 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-white/25"
                    >
                      + Create Offer
                    </button>
                  </div>
                </div>

                {/* Live KPI Cards */}
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  <Tilt3DCard
                    onClick={() => setActivePage('wallet')}
                    className="cursor-pointer rounded-3xl border border-[#C8B5F5] bg-white p-5 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#29243A]/65 uppercase">Available Credits</span>
                      <div className="rounded-xl bg-[#F0EAFE] p-2 text-[#7652D6]">
                        <Wallet className="h-4 w-4" />
                      </div>
                    </div>
                    <p className="mt-3 text-3xl font-extrabold text-[#51359B]">
                      <AnimatedCreditCounter value={walletInfo.balance} /> <span className="text-sm font-semibold">Cr</span>
                    </p>
                    <p className="mt-1 text-xs text-[#29243A]/60">Earned {walletInfo.earnings} • Spent {walletInfo.deductions}</p>
                  </Tilt3DCard>

                  <Tilt3DCard
                    onClick={() => setActivePage('sessions')}
                    className="cursor-pointer rounded-3xl border border-[#B8DCCB] bg-[#FFF9F0] p-5 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#29243A]/65 uppercase">Upcoming Sessions</span>
                      <div className="rounded-xl bg-[#B8DCCB]/45 p-2 text-[#29243A]">
                        <Calendar className="h-4 w-4" />
                      </div>
                    </div>
                    <p className="font-mono-code mt-3 text-3xl font-extrabold text-[#29243A]">
                      {myLearnerBookings.filter((b) => b.status === 'Booked').length}
                    </p>
                    <p className="mt-1 text-xs text-[#29243A]/60">Max 3 active bookings allowed</p>
                  </Tilt3DCard>

                  <Tilt3DCard
                    onClick={() => setActivePage('sessions')}
                    className="cursor-pointer rounded-3xl border border-[#C8B5F5]/70 bg-white p-5 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#29243A]/65 uppercase">Completed Sessions</span>
                      <div className="rounded-xl bg-[#F0EAFE] p-2 text-[#51359B]">
                        <CheckCircle2 className="h-4 w-4" />
                      </div>
                    </div>
                    <p className="font-mono-code mt-3 text-3xl font-extrabold text-[#29243A]">
                      {
                        appState.bookings.filter(
                          (b) =>
                            b.status === 'Completed' &&
                            (b.learnerId === activeMember.id || b.mentorId === activeMember.id)
                        ).length
                      }
                    </p>
                    <p className="mt-1 text-xs text-[#29243A]/60">Learned & taught combined</p>
                  </Tilt3DCard>

                  <Tilt3DCard
                    onClick={() => setActivePage('mentor')}
                    className="cursor-pointer rounded-3xl border border-[#F4C9B6] bg-white p-5 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#29243A]/65 uppercase">Skills Teaching</span>
                      <div className="rounded-xl bg-[#F4C9B6]/45 p-2 text-[#51359B]">
                        <Award className="h-4 w-4" />
                      </div>
                    </div>
                    <p className="font-mono-code mt-3 text-3xl font-extrabold text-[#29243A]">
                      {appState.offers.filter((o) => o.mentorId === activeMember.id).length}
                    </p>
                    <p className="mt-1 text-xs text-[#29243A]/60">Active listings in Marketplace</p>
                  </Tilt3DCard>
                </div>

                {/* Recent Activity & Recommended Skills */}
                <div className="grid gap-6 lg:grid-cols-12">
                  <div className="rounded-3xl border border-[#C8B5F5]/70 bg-white p-6 shadow-sm lg:col-span-6">
                    <div className="mb-4 flex items-center justify-between">
                      <h2 className="text-lg font-extrabold text-[#29243A]">Recent Ledger Activity</h2>
                      <button
                        onClick={() => setActivePage('wallet')}
                        className="text-xs font-bold text-[#7652D6] hover:underline"
                      >
                        Full Ledger →
                      </button>
                    </div>
                    <div className="space-y-3">
                      {walletInfo.transactions.slice(0, 5).map((tx) => (
                        <div
                          key={tx.id}
                          className="flex items-center justify-between rounded-2xl border border-[#C8B5F5]/40 bg-[#FBFAF7] px-4 py-3"
                        >
                          <div>
                            <p className="text-sm font-bold text-[#29243A]">{tx.description}</p>
                            <p className="font-mono-code text-[11px] text-[#29243A]/55">
                              {tx.id} • {formatDateTime(tx.date)}
                            </p>
                          </div>
                          <span
                            className={`font-mono-code rounded-xl px-2.5 py-1 text-xs font-extrabold ${
                              tx.amount >= 0
                                ? 'bg-[#B8DCCB]/45 text-[#29243A]'
                                : 'bg-[#F4C9B6]/50 text-[#51359B]'
                            }`}
                          >
                            {tx.amount >= 0 ? `+${tx.amount}` : tx.amount} Cr
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-3xl border border-[#C8B5F5]/70 bg-white p-6 shadow-sm lg:col-span-6">
                    <div className="mb-4 flex items-center justify-between">
                      <h2 className="text-lg font-extrabold text-[#29243A]">Recommended Skills for You</h2>
                      <button
                        onClick={() => setActivePage('marketplace')}
                        className="text-xs font-bold text-[#7652D6] hover:underline"
                      >
                        View All →
                      </button>
                    </div>
                    <div className="space-y-3">
                      {appState.offers
                        .filter((o) => o.mentorId !== activeMember.id && o.slots.some((s) => !s.bookedBy))
                        .slice(0, 4)
                        .map((offer) => {
                          const mentor = appState.members.find((m) => m.id === offer.mentorId);
                          return (
                            <div
                              key={offer.id}
                              className="flex items-center justify-between gap-3 rounded-2xl border border-[#C8B5F5]/40 bg-[#FFF9F0] p-3.5"
                            >
                              <div>
                                <span className="text-[11px] font-bold text-[#7652D6]">{offer.category}</span>
                                <p className="text-sm font-extrabold text-[#29243A]">{offer.title}</p>
                                <p className="text-xs text-[#29243A]/70">
                                  by {mentor?.name} • {offer.duration}m • ★ {getOfferAverage(offer)}
                                </p>
                              </div>
                              <button
                                onClick={() => openBookingModal(offer)}
                                className="shrink-0 rounded-xl bg-[#7652D6] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#51359B]"
                              >
                                Book ({offer.credits} Cr)
                              </button>
                            </div>
                          );
                        })}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ================================================================
                PAGE: MARKETPLACE
               ================================================================ */}
            {activePage === 'marketplace' && (
              <div className="space-y-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                  <div>
                    <span className="rounded-full bg-[#F0EAFE] px-3 py-1 text-xs font-bold text-[#7652D6]">
                      Peer Exchange Directory
                    </span>
                    <h1 className="mt-2 text-3xl font-extrabold text-[#29243A]">Skill Marketplace</h1>
                    <p className="mt-1 text-sm text-[#29243A]/75">
                      Explore {appState.offers.length} peer-led sessions across 12 categories. Filter, compare ratings, and reserve your slot.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#C8B5F5] bg-white px-4 py-2.5 text-sm font-bold text-[#51359B]">
                    Your Balance: <span className="font-mono-code text-[#7652D6]">{walletInfo.balance} Credits</span>
                  </div>
                </div>

                {/* Search, Combined Filters & Sorting Bar */}
                <div className="grid gap-3 rounded-3xl border border-[#C8B5F5] bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-4">
                  <div className="relative">
                    <Search className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-[#7652D6]" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search skill or mentor..."
                      className="w-full rounded-xl border border-[#C8B5F5] bg-[#FBFAF7] py-2.5 pr-3 pl-10 text-sm font-medium text-[#29243A] focus:border-[#7652D6] focus:outline-none"
                    />
                  </div>

                  <div className="relative">
                    <Filter className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-[#7652D6]" />
                    <select
                      value={categoryFilter}
                      onChange={(e) => setCategoryFilter(e.target.value)}
                      className="w-full rounded-xl border border-[#C8B5F5] bg-[#FBFAF7] py-2.5 pr-3 pl-10 text-sm font-semibold text-[#29243A] focus:border-[#7652D6] focus:outline-none"
                    >
                      <option value="All">All Categories (12)</option>
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <select
                      value={levelFilter}
                      onChange={(e) => setLevelFilter(e.target.value)}
                      className="w-full rounded-xl border border-[#C8B5F5] bg-[#FBFAF7] px-3.5 py-2.5 text-sm font-semibold text-[#29243A] focus:border-[#7652D6] focus:outline-none"
                    >
                      <option value="All">All Skill Levels</option>
                      {LEVELS.map((l) => (
                        <option key={l} value={l}>
                          {l}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="relative">
                    <ArrowUpDown className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-[#7652D6]" />
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="w-full rounded-xl border border-[#C8B5F5] bg-[#FBFAF7] py-2.5 pr-3 pl-10 text-sm font-semibold text-[#29243A] focus:border-[#7652D6] focus:outline-none"
                    >
                      <option value="default">Sort: Featured</option>
                      <option value="cost-asc">Credit Cost: Low to High</option>
                      <option value="cost-desc">Credit Cost: High to Low</option>
                      <option value="rating-desc">Rating: High to Low</option>
                    </select>
                  </div>
                </div>

                {/* Offer Cards Grid */}
                {filteredOffers.length === 0 ? (
                  <div className="rounded-3xl border border-[#C8B5F5] bg-white p-12 text-center">
                    <p className="text-lg font-bold text-[#29243A]">No skill offers match your current filters.</p>
                    <button
                      onClick={() => {
                        setSearchQuery('');
                        setCategoryFilter('All');
                        setLevelFilter('All');
                        setSortBy('default');
                      }}
                      className="mt-4 rounded-xl bg-[#7652D6] px-5 py-2.5 text-sm font-bold text-white"
                    >
                      Clear All Filters
                    </button>
                  </div>
                ) : (
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {filteredOffers.map((offer) => {
                      const mentor = appState.members.find((m) => m.id === offer.mentorId);
                      const openSlots = offer.slots.filter((s) => !s.bookedBy).length;
                      const isFullyBooked = openSlots === 0;
                      const isOwnOffer = offer.mentorId === activeMember.id;
                      const badgeStyle = CATEGORY_BADGE_STYLES[offer.category] || 'bg-[#F0EAFE] text-[#51359B] border-[#C8B5F5]';

                      return (
                        <Tilt3DCard
                          key={offer.id}
                          className="flex flex-col justify-between rounded-3xl border border-[#C8B5F5]/80 bg-white p-6 shadow-sm hover:shadow-xl"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <span className={`rounded-full border px-3 py-1 text-[11px] font-bold ${badgeStyle}`}>
                                {offer.category}
                              </span>
                              <span className="rounded-lg bg-[#FFF9F0] px-2.5 py-1 text-xs font-bold text-[#51359B]">
                                {offer.level}
                              </span>
                            </div>

                            <h3
                              onClick={() => {
                                setSelectedOfferId(offer.id);
                                setActivePage('skill-details');
                              }}
                              className="mt-4 cursor-pointer text-lg font-extrabold text-[#29243A] transition hover:text-[#7652D6]"
                            >
                              {offer.title}
                            </h3>
                            <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#29243A]/70">
                              {offer.description}
                            </p>

                            {/* Mentor Row */}
                            <div className="mt-4 flex items-center gap-2.5 rounded-2xl bg-[#FBFAF7] p-2.5">
                              <div
                                className={`flex h-9 w-9 items-center justify-center rounded-xl text-xs font-extrabold text-white ${
                                  mentor?.avatarBg || 'bg-[#7652D6]'
                                }`}
                              >
                                {mentor?.initials || 'M'}
                              </div>
                              <div>
                                <p className="text-xs font-bold text-[#29243A]">
                                  {mentor?.name} {isOwnOffer && <span className="text-[#7652D6]">(You)</span>}
                                </p>
                                <p className="text-[11px] text-[#29243A]/65">{mentor?.department}</p>
                              </div>
                            </div>
                          </div>

                          <div className="mt-5 border-t border-[#C8B5F5]/40 pt-4">
                            <div className="mb-4 flex items-center justify-between text-xs font-bold">
                              <span className="flex items-center gap-1 text-[#29243A]/80">
                                <Clock className="h-3.5 w-3.5 text-[#7652D6]" /> {offer.duration} mins
                              </span>
                              <span className="flex items-center gap-1 text-[#51359B]">
                                <Star className="h-3.5 w-3.5 fill-[#F5B841] text-[#F5B841]" /> {getOfferAverage(offer)} (
                                {offer.ratingCount})
                              </span>
                              <span
                                className={`rounded-lg px-2 py-0.5 ${
                                  isFullyBooked
                                    ? 'bg-[#F4C9B6]/60 text-[#51359B]'
                                    : 'bg-[#B8DCCB]/45 text-[#29243A]'
                                }`}
                              >
                                {isFullyBooked ? 'Fully Booked' : `${openSlots} Slot${openSlots > 1 ? 's' : ''}`}
                              </span>
                            </div>

                            <div className="flex items-center justify-between gap-2">
                              <div>
                                <span className="font-mono-code text-xl font-extrabold text-[#51359B]">
                                  {offer.credits}
                                </span>
                                <span className="ml-1 text-xs font-bold text-[#29243A]/70">
                                  Credit{offer.credits > 1 ? 's' : ''}
                                </span>
                              </div>

                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => {
                                    setSelectedOfferId(offer.id);
                                    setActivePage('skill-details');
                                  }}
                                  className="rounded-xl border border-[#C8B5F5] px-3 py-2 text-xs font-bold text-[#51359B] transition hover:bg-[#F0EAFE]"
                                >
                                  Details
                                </button>

                                <button
                                  disabled={isFullyBooked || isOwnOffer}
                                  onClick={() => openBookingModal(offer)}
                                  className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                                    isFullyBooked || isOwnOffer
                                      ? 'cursor-not-allowed bg-[#C8B5F5]/40 text-[#29243A]/45'
                                      : 'bg-[#7652D6] text-white shadow hover:bg-[#51359B]'
                                  }`}
                                >
                                  {isOwnOffer ? 'Your Offer' : isFullyBooked ? 'Fully Booked' : 'Book Session'}
                                </button>
                              </div>
                            </div>
                          </div>
                        </Tilt3DCard>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* ================================================================
                PAGE: SKILL DETAILS
               ================================================================ */}
            {activePage === 'skill-details' && selectedOffer && (
              <div className="space-y-6">
                <button
                  onClick={() => setActivePage('marketplace')}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#C8B5F5] bg-white px-4 py-2 text-xs font-bold text-[#51359B] hover:bg-[#F0EAFE]"
                >
                  <ArrowLeft className="h-4 w-4" /> Back to Marketplace
                </button>

                <div className="grid gap-8 rounded-3xl border border-[#C8B5F5] bg-white p-6 shadow-sm sm:p-8 lg:grid-cols-12">
                  <div className="space-y-5 lg:col-span-8">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#F0EAFE] px-3.5 py-1 text-xs font-bold text-[#7652D6]">
                        {selectedOffer.category}
                      </span>
                      <span className="rounded-full bg-[#FFF9F0] px-3.5 py-1 text-xs font-bold text-[#51359B]">
                        {selectedOffer.level} Level
                      </span>
                      <span className="rounded-full bg-[#B8DCCB]/40 px-3.5 py-1 text-xs font-bold text-[#29243A]">
                        ★ {getOfferAverage(selectedOffer)} ({selectedOffer.ratingCount} ratings)
                      </span>
                    </div>

                    <h1 className="text-3xl font-extrabold text-[#29243A]">{selectedOffer.title}</h1>
                    <p className="text-base leading-relaxed text-[#29243A]/80">{selectedOffer.description}</p>

                    <div className="rounded-2xl border border-[#C8B5F5]/60 bg-[#FBFAF7] p-5">
                      <h3 className="text-sm font-extrabold text-[#51359B] uppercase">Available 7-Day Time Slots</h3>
                      <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                        {selectedOffer.slots.map((sl) => (
                          <div
                            key={sl.id}
                            className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs font-bold ${
                              sl.bookedBy
                                ? 'border-[#F4C9B6] bg-[#FFF9F0] text-[#29243A]/50'
                                : 'border-[#B8DCCB] bg-white text-[#29243A]'
                            }`}
                          >
                            <span>{formatDateTime(sl.startTime)}</span>
                            <span>{sl.bookedBy ? 'Booked' : 'Open'}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between rounded-3xl border border-[#C8B5F5] bg-[#FFF9F0] p-6 lg:col-span-4">
                    <div>
                      <p className="text-xs font-bold text-[#51359B] uppercase">Session Exchange Rate</p>
                      <p className="font-mono-code mt-2 text-4xl font-extrabold text-[#29243A]">
                        {selectedOffer.credits} <span className="text-base font-bold text-[#7652D6]">Credits</span>
                      </p>
                      <p className="mt-1 text-xs text-[#29243A]/70">Duration: {selectedOffer.duration} minutes</p>

                      <div className="mt-6 border-t border-[#C8B5F5]/60 pt-4 text-xs leading-relaxed text-[#29243A]/75">
                        <p>• 100% credit refund if cancelled 2+ hours before start.</p>
                        <p className="mt-1">• 50% refund (rounded down) within 2 hours of start.</p>
                      </div>
                    </div>

                    <button
                      disabled={
                        selectedOffer.mentorId === activeMember.id ||
                        selectedOffer.slots.filter((s) => !s.bookedBy).length === 0
                      }
                      onClick={() => openBookingModal(selectedOffer)}
                      className="mt-6 w-full rounded-2xl bg-[#7652D6] py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#51359B] disabled:cursor-not-allowed disabled:bg-[#C8B5F5]"
                    >
                      {selectedOffer.mentorId === activeMember.id
                        ? 'Your Own Skill Offer'
                        : selectedOffer.slots.filter((s) => !s.bookedBy).length === 0
                        ? 'Fully Booked'
                        : 'Select Slot & Book'}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ================================================================
                PAGE: MY WALLET
               ================================================================ */}
            {activePage === 'wallet' && (
              <div className="space-y-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h1 className="text-3xl font-extrabold text-[#29243A]">My Credit Wallet</h1>
                    <p className="mt-1 text-sm text-[#29243A]/75">
                      Every credit change is backed by an immutable ledger entry.
                    </p>
                  </div>
                  <button
                    onClick={handleExportCSV}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#C8B5F5] bg-white px-4 py-2.5 text-xs font-bold text-[#51359B] shadow-sm transition hover:bg-[#F0EAFE]"
                  >
                    <Download className="h-4 w-4" /> Export CSV Ledger
                  </button>
                </div>

                {/* 3D Coin + Balance Formula Breakdown */}
                <div className="grid items-center gap-6 rounded-3xl border border-[#C8B5F5] bg-white p-6 shadow-sm sm:p-8 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <Wallet3DCoin balance={walletInfo.balance} />
                  </div>

                  <div className="space-y-4 lg:col-span-8">
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                      <div className="rounded-2xl bg-[#F0EAFE] p-4">
                        <p className="text-[11px] font-bold text-[#51359B] uppercase">Current Balance</p>
                        <p className="mt-1 text-2xl font-extrabold text-[#29243A]">
                          <AnimatedCreditCounter value={walletInfo.balance} /> Cr
                        </p>
                      </div>
                      <div className="rounded-2xl bg-[#FFF9F0] p-4">
                        <p className="text-[11px] font-bold text-[#29243A]/65 uppercase">Starting Grant</p>
                        <p className="font-mono-code mt-1 text-2xl font-extrabold text-[#29243A]">
                          +{walletInfo.starting} Cr
                        </p>
                      </div>
                      <div className="rounded-2xl bg-[#B8DCCB]/35 p-4">
                        <p className="text-[11px] font-bold text-[#29243A]/75 uppercase">Credits Earned</p>
                        <p className="font-mono-code mt-1 text-2xl font-extrabold text-[#29243A]">
                          +{walletInfo.earnings} Cr
                        </p>
                      </div>
                      <div className="rounded-2xl bg-[#F4C9B6]/35 p-4">
                        <p className="text-[11px] font-bold text-[#51359B] uppercase">Credits Spent</p>
                        <p className="font-mono-code mt-1 text-2xl font-extrabold text-[#51359B]">
                          -{walletInfo.deductions} Cr
                        </p>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-[#C8B5F5]/60 bg-[#FBFAF7] px-4 py-3 text-xs font-semibold text-[#29243A]/80">
                      Ledger Audit Formula: Starting ({walletInfo.starting}) + Refunds ({walletInfo.refunds}) + Earnings (
                      {walletInfo.earnings}) − Booking Deductions ({walletInfo.deductions}) ={' '}
                      <span className="font-mono-code font-extrabold text-[#7652D6]">{walletInfo.balance} Credits</span>
                    </div>
                  </div>
                </div>

                {/* Transaction History Table */}
                <div className="overflow-hidden rounded-3xl border border-[#C8B5F5] bg-white shadow-sm">
                  <div className="border-b border-[#C8B5F5]/50 px-6 py-4">
                    <h2 className="text-lg font-extrabold text-[#29243A]">Transaction Ledger</h2>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-[#FFF9F0] text-xs font-extrabold text-[#51359B] uppercase">
                        <tr>
                          <th className="px-6 py-3.5">Transaction ID</th>
                          <th className="px-6 py-3.5">Date</th>
                          <th className="px-6 py-3.5">Type</th>
                          <th className="px-6 py-3.5">Description</th>
                          <th className="px-6 py-3.5">Session / Ref</th>
                          <th className="px-6 py-3.5 text-right">Amount</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#C8B5F5]/35">
                        {walletInfo.transactions.map((tx) => (
                          <tr key={tx.id} className="hover:bg-[#FBFAF7]">
                            <td className="font-mono-code px-6 py-3.5 text-xs font-bold text-[#51359B]">{tx.id}</td>
                            <td className="px-6 py-3.5 text-xs text-[#29243A]/75">{formatDateTime(tx.date)}</td>
                            <td className="px-6 py-3.5">
                              <span className="rounded-full bg-[#F0EAFE] px-2.5 py-0.5 text-xs font-bold text-[#7652D6]">
                                {tx.type}
                              </span>
                            </td>
                            <td className="px-6 py-3.5 font-semibold text-[#29243A]">{tx.description}</td>
                            <td className="font-mono-code px-6 py-3.5 text-xs text-[#29243A]/70">{tx.relatedId}</td>
                            <td
                              className={`font-mono-code px-6 py-3.5 text-right font-extrabold ${
                                tx.amount >= 0 ? 'text-[#29243A]' : 'text-[#7652D6]'
                              }`}
                            >
                              {tx.amount >= 0 ? `+${tx.amount}` : tx.amount} Cr
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* ================================================================
                PAGE: MY SESSIONS
               ================================================================ */}
            {activePage === 'sessions' && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h1 className="text-3xl font-extrabold text-[#29243A]">My Learning Sessions</h1>
                    <p className="mt-1 text-sm text-[#29243A]/75">
                      Manage booked sessions, check refund windows, and rate completed mentorship.
                    </p>
                  </div>

                  <div className="flex items-center gap-2 rounded-2xl border border-[#C8B5F5] bg-white p-1">
                    <button
                      onClick={() => setSessionViewMode('list')}
                      className={`rounded-xl px-3.5 py-1.5 text-xs font-bold ${
                        sessionViewMode === 'list' ? 'bg-[#7652D6] text-white' : 'text-[#29243A]/70'
                      }`}
                    >
                      List View
                    </button>
                    <button
                      onClick={() => setSessionViewMode('calendar')}
                      className={`rounded-xl px-3.5 py-1.5 text-xs font-bold ${
                        sessionViewMode === 'calendar' ? 'bg-[#7652D6] text-white' : 'text-[#29243A]/70'
                      }`}
                    >
                      Calendar View
                    </button>
                  </div>
                </div>

                {/* Status Tabs */}
                <div className="flex gap-2">
                  {['Booked', 'Completed', 'Cancelled'].map((tab) => {
                    const count = myLearnerBookings.filter((b) => b.status === tab).length;
                    return (
                      <button
                        key={tab}
                        onClick={() => setSessionTab(tab)}
                        className={`rounded-2xl px-4 py-2.5 text-xs font-extrabold transition ${
                          sessionTab === tab
                            ? 'bg-[#51359B] text-white shadow'
                            : 'border border-[#C8B5F5] bg-white text-[#29243A]/80 hover:bg-[#F0EAFE]'
                        }`}
                      >
                        {tab} ({count})
                      </button>
                    );
                  })}
                </div>

                {sessionViewMode === 'calendar' ? (
                  <div className="rounded-3xl border border-[#C8B5F5] bg-white p-6 shadow-sm">
                    <h2 className="mb-4 text-lg font-extrabold text-[#29243A]">7-Day Session Schedule</h2>
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                      {myLearnerBookings.map((b) => (
                        <div key={b.id} className="rounded-2xl border border-[#C8B5F5] bg-[#FFF9F0] p-4">
                          <span className="rounded-full bg-[#F0EAFE] px-2.5 py-0.5 text-[10px] font-bold text-[#7652D6]">
                            {b.status}
                          </span>
                          <p className="mt-2 text-sm font-extrabold text-[#29243A]">{b.skillTitle}</p>
                          <p className="mt-1 text-xs font-semibold text-[#51359B]">{formatDateTime(b.startTime)}</p>
                          <p className="mt-0.5 text-[11px] text-[#29243A]/65">{b.duration} mins • {b.credits} Cr</p>
                        </div>
                      ))}
                      {myLearnerBookings.length === 0 && (
                        <p className="text-sm text-[#29243A]/65">No sessions scheduled yet.</p>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {myLearnerBookings.filter((b) => b.status === sessionTab).length === 0 ? (
                      <div className="rounded-3xl border border-[#C8B5F5] bg-white p-10 text-center">
                        <p className="text-base font-bold text-[#29243A]">No {sessionTab.toLowerCase()} sessions found.</p>
                      </div>
                    ) : (
                      myLearnerBookings
                        .filter((b) => b.status === sessionTab)
                        .map((b) => {
                          const mentor = appState.members.find((m) => m.id === b.mentorId);
                          const refundPreview = calculateRefund(b.credits, b.startTime);

                          return (
                            <div
                              key={b.id}
                              className="flex flex-col justify-between gap-4 rounded-3xl border border-[#C8B5F5] bg-white p-6 shadow-sm sm:flex-row sm:items-center"
                            >
                              <div className="space-y-1.5">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="font-mono-code rounded-lg bg-[#F0EAFE] px-2.5 py-0.5 text-xs font-bold text-[#51359B]">
                                    {b.id}
                                  </span>
                                  <span className="rounded-full bg-[#FFF9F0] px-2.5 py-0.5 text-xs font-bold text-[#7652D6]">
                                    {b.status}
                                  </span>
                                </div>
                                <h3 className="text-lg font-extrabold text-[#29243A]">{b.skillTitle}</h3>
                                <p className="text-xs font-medium text-[#29243A]/75">
                                  Mentor: <strong>{mentor?.name}</strong> • {formatDateTime(b.startTime)} • {b.duration}{' '}
                                  mins • <strong>{b.credits} Cr</strong>
                                </p>
                                {b.status === 'Booked' && (
                                  <p className="text-[11px] font-semibold text-[#51359B]">
                                    Cancellation policy now: {refundPreview.percentage}% refund ({refundPreview.refundAmount}{' '}
                                    Cr)
                                  </p>
                                )}
                              </div>

                              <div className="flex items-center gap-3">
                                {b.status === 'Booked' && (
                                  <button
                                    onClick={() => handleCancelSession(b.id)}
                                    className="rounded-xl border border-[#F4C9B6] bg-[#FFF9F0] px-4 py-2.5 text-xs font-bold text-[#51359B] transition hover:bg-[#F4C9B6]/45"
                                  >
                                    Cancel Session
                                  </button>
                                )}

                                {b.status === 'Completed' && !b.rated && (
                                  <button
                                    onClick={() => {
                                      setRatingModalBooking(b);
                                      setRatingStars(5);
                                    }}
                                    className="rounded-xl bg-[#7652D6] px-4 py-2.5 text-xs font-bold text-white shadow transition hover:bg-[#51359B]"
                                  >
                                    Rate Mentor (1–5 ★)
                                  </button>
                                )}

                                {b.status === 'Completed' && b.rated && (
                                  <span className="rounded-xl bg-[#B8DCCB]/45 px-3.5 py-2 text-xs font-extrabold text-[#29243A]">
                                    Rated {b.ratingValue} ★
                                  </span>
                                )}
                              </div>
                            </div>
                          );
                        })
                    )}
                  </div>
                )}
              </div>
            )}

            {/* ================================================================
                PAGE: MENTOR DESK
               ================================================================ */}
            {activePage === 'mentor' && (
              <div className="space-y-8">
                <div>
                  <span className="rounded-full bg-[#F0EAFE] px-3 py-1 text-xs font-bold text-[#7652D6]">
                    Teaching Studio
                  </span>
                  <h1 className="mt-2 text-3xl font-extrabold text-[#29243A]">Mentor Desk</h1>
                  <p className="mt-1 text-sm text-[#29243A]/75">
                    Publish new skill offers with future slots and mark started sessions complete to earn credits.
                  </p>
                </div>

                <div className="grid gap-8 lg:grid-cols-12">
                  {/* A. Create Offer Form */}
                  <form
                    onSubmit={handleCreateOffer}
                    className="space-y-4 rounded-3xl border border-[#C8B5F5] bg-white p-6 shadow-sm lg:col-span-5"
                  >
                    <h2 className="text-lg font-extrabold text-[#29243A]">Create New Skill Offer</h2>

                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#51359B]">Skill Title *</label>
                      <input
                        type="text"
                        value={offerTitle}
                        onChange={(e) => setOfferTitle(e.target.value)}
                        placeholder="e.g., React Performance Optimization"
                        className="w-full rounded-xl border border-[#C8B5F5] bg-[#FBFAF7] px-3.5 py-2.5 text-sm font-medium focus:border-[#7652D6] focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="mb-1 block text-xs font-bold text-[#51359B]">Category *</label>
                        <select
                          value={offerCategory}
                          onChange={(e) => setOfferCategory(e.target.value)}
                          className="w-full rounded-xl border border-[#C8B5F5] bg-[#FBFAF7] px-3 py-2.5 text-xs font-bold"
                        >
                          {CATEGORIES.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="mb-1 block text-xs font-bold text-[#51359B]">Skill Level *</label>
                        <select
                          value={offerLevel}
                          onChange={(e) => setOfferLevel(e.target.value)}
                          className="w-full rounded-xl border border-[#C8B5F5] bg-[#FBFAF7] px-3 py-2.5 text-xs font-bold"
                        >
                          {LEVELS.map((l) => (
                            <option key={l} value={l}>
                              {l}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="mb-1 block text-xs font-bold text-[#51359B]">Duration *</label>
                        <select
                          value={offerDuration}
                          onChange={(e) => setOfferDuration(Number(e.target.value))}
                          className="w-full rounded-xl border border-[#C8B5F5] bg-[#FBFAF7] px-3 py-2.5 text-xs font-bold"
                        >
                          <option value={30}>30 Minutes</option>
                          <option value={60}>60 Minutes</option>
                        </select>
                      </div>

                      <div>
                        <label className="mb-1 block text-xs font-bold text-[#51359B]">Credits (1–5) *</label>
                        <input
                          type="number"
                          min={1}
                          max={5}
                          value={offerCredits}
                          onChange={(e) => setOfferCredits(Number(e.target.value))}
                          className="w-full rounded-xl border border-[#C8B5F5] bg-[#FBFAF7] px-3.5 py-2 text-sm font-bold"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#51359B]">Description</label>
                      <textarea
                        rows={2}
                        value={offerDesc}
                        onChange={(e) => setOfferDesc(e.target.value)}
                        placeholder="What will learners build or master?"
                        className="w-full rounded-xl border border-[#C8B5F5] bg-[#FBFAF7] px-3.5 py-2 text-xs"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#51359B]">
                        Add Future Time Slots * ({draftSlots.length} added)
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="datetime-local"
                          value={newSlotInput}
                          onChange={(e) => setNewSlotInput(e.target.value)}
                          className="flex-1 rounded-xl border border-[#C8B5F5] bg-[#FBFAF7] px-3 py-2 text-xs font-semibold"
                        />
                        <button
                          type="button"
                          onClick={addDraftSlot}
                          className="rounded-xl bg-[#F0EAFE] px-3.5 py-2 text-xs font-bold text-[#51359B] hover:bg-[#C8B5F5]/60"
                        >
                          + Add
                        </button>
                      </div>
                      {draftSlots.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {draftSlots.map((ds, idx) => (
                            <span
                              key={idx}
                              className="inline-flex items-center gap-1 rounded-lg bg-[#FFF9F0] px-2.5 py-1 text-[11px] font-bold text-[#51359B]"
                            >
                              {formatDateTime(ds)}
                              <button
                                type="button"
                                onClick={() => setDraftSlots((prev) => prev.filter((_, i) => i !== idx))}
                              >
                                <X className="h-3 w-3" />
                              </button>
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-2xl bg-[#7652D6] py-3 text-sm font-bold text-white shadow transition hover:bg-[#51359B]"
                    >
                      Publish Skill Offer
                    </button>
                  </form>

                  {/* B. Manage Student Bookings */}
                  <div className="space-y-4 rounded-3xl border border-[#C8B5F5] bg-white p-6 shadow-sm lg:col-span-7">
                    <h2 className="text-lg font-extrabold text-[#29243A]">
                      Student Bookings for Your Offers ({mentorBookings.length})
                    </h2>

                    {mentorBookings.length === 0 ? (
                      <div className="rounded-2xl bg-[#FBFAF7] p-8 text-center text-sm text-[#29243A]/70">
                        No students have booked your offers yet. Switch demo members to test booking!
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {mentorBookings.map((b) => {
                          const learner = appState.members.find((m) => m.id === b.learnerId);
                          const hasStarted = Date.now() >= new Date(b.startTime).getTime();

                          return (
                            <div
                              key={b.id}
                              className="flex flex-col justify-between gap-3 rounded-2xl border border-[#C8B5F5]/60 bg-[#FFF9F0] p-4 sm:flex-row sm:items-center"
                            >
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="font-mono-code text-xs font-extrabold text-[#51359B]">{b.id}</span>
                                  <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#7652D6]">
                                    {b.status}
                                  </span>
                                </div>
                                <p className="mt-1 text-sm font-extrabold text-[#29243A]">{b.skillTitle}</p>
                                <p className="text-xs text-[#29243A]/75">
                                  Learner: <strong>{learner?.name}</strong> • {formatDateTime(b.startTime)} •{' '}
                                  <strong>+{b.credits} Cr</strong>
                                </p>
                              </div>

                              <div>
                                {b.status === 'Booked' && (
                                  <button
                                    onClick={() => handleCompleteMentorSession(b.id)}
                                    className={`rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                                      hasStarted
                                        ? 'bg-[#7652D6] text-white shadow hover:bg-[#51359B]'
                                        : 'border border-[#C8B5F5] bg-white text-[#29243A]/55'
                                    }`}
                                  >
                                    {hasStarted ? `Complete (+${b.credits} Cr)` : 'Starts Later'}
                                  </button>
                                )}
                                {b.status === 'Completed' && (
                                  <span className="rounded-xl bg-[#B8DCCB]/45 px-3 py-1.5 text-xs font-extrabold text-[#29243A]">
                                    Earned +{b.credits} Cr
                                  </span>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* ================================================================
                PAGE: MY PROFILE
               ================================================================ */}
            {activePage === 'profile' && (
              <div className="space-y-6">
                <div className="rounded-3xl border border-[#C8B5F5] bg-white p-6 shadow-sm sm:p-8">
                  <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                    <div
                      className={`flex h-20 w-20 items-center justify-center rounded-3xl text-2xl font-extrabold text-white shadow-lg ${activeMember.avatarBg}`}
                    >
                      {activeMember.initials}
                    </div>
                    <div>
                      <span className="rounded-full bg-[#F0EAFE] px-3 py-1 text-xs font-bold text-[#7652D6]">
                        {activeMember.department}
                      </span>
                      <h1 className="mt-2 text-3xl font-extrabold text-[#29243A]">{activeMember.name}</h1>
                      <p className="text-sm font-semibold text-[#51359B]">{activeMember.role}</p>
                      <p className="mt-2 max-w-2xl text-sm text-[#29243A]/75">{activeMember.bio}</p>
                    </div>
                  </div>
                </div>

                <div className="rounded-3xl border border-[#C8B5F5] bg-white p-6 shadow-sm">
                  <h2 className="mb-4 text-lg font-extrabold text-[#29243A]">
                    Skills Offered by {activeMember.name}
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {appState.offers
                      .filter((o) => o.mentorId === activeMember.id)
                      .map((o) => (
                        <div key={o.id} className="rounded-2xl border border-[#C8B5F5]/60 bg-[#FFF9F0] p-4">
                          <span className="text-xs font-bold text-[#7652D6]">{o.category}</span>
                          <p className="mt-1 text-base font-extrabold text-[#29243A]">{o.title}</p>
                          <p className="mt-1 text-xs text-[#29243A]/70">
                            {o.level} • {o.duration} mins • {o.credits} Credits • ★ {getOfferAverage(o)}
                          </p>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            )}

            {/* ================================================================
                PAGE: NOTIFICATIONS
               ================================================================ */}
            {activePage === 'notifications' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h1 className="text-3xl font-extrabold text-[#29243A]">Notifications</h1>
                  <button
                    onClick={() =>
                      setAppState((prev) => ({
                        ...prev,
                        notifications: prev.notifications.map((n) =>
                          n.memberId === activeMember.id ? { ...n, read: true } : n
                        ),
                      }))
                    }
                    className="rounded-xl bg-[#F0EAFE] px-4 py-2 text-xs font-bold text-[#51359B] hover:bg-[#C8B5F5]/50"
                  >
                    Mark All Read
                  </button>
                </div>

                <div className="space-y-3">
                  {appState.notifications
                    .filter((n) => n.memberId === activeMember.id)
                    .map((n) => (
                      <div
                        key={n.id}
                        className={`rounded-2xl border p-4 ${
                          n.read ? 'border-[#C8B5F5]/50 bg-white' : 'border-[#7652D6] bg-[#FFF9F0]'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-extrabold text-[#29243A]">{n.title}</p>
                          <span className="text-xs text-[#29243A]/60">{formatDateTime(n.time)}</span>
                        </div>
                        <p className="mt-1 text-xs text-[#29243A]/80">{n.message}</p>
                      </div>
                    ))}
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* ======================================================================
          MODAL 1: BOOK SESSION MODAL
         ====================================================================== */}
      {bookingModalOffer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#29243A]/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl border border-[#C8B5F5] bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-[#29243A]">Book Skill Session</h3>
              <button onClick={() => setBookingModalOffer(null)} className="rounded-lg p-1 text-[#29243A]/60">
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-2 text-sm font-bold text-[#51359B]">{bookingModalOffer.title}</p>
            <p className="text-xs text-[#29243A]/70">
              Cost: <strong>{bookingModalOffer.credits} Credits</strong> • Duration: {bookingModalOffer.duration} mins
            </p>

            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-bold text-[#29243A] uppercase">
                Select Available Time Slot
              </label>
              <div className="space-y-2">
                {bookingModalOffer.slots
                  .filter((s) => !s.bookedBy)
                  .map((s) => (
                    <label
                      key={s.id}
                      className={`flex cursor-pointer items-center justify-between rounded-xl border p-3 text-xs font-bold ${
                        selectedSlotId === s.id
                          ? 'border-[#7652D6] bg-[#F0EAFE] text-[#51359B]'
                          : 'border-[#C8B5F5]/60 bg-[#FBFAF7]'
                      }`}
                    >
                      <span>{formatDateTime(s.startTime)}</span>
                      <input
                        type="radio"
                        name="slot"
                        checked={selectedSlotId === s.id}
                        onChange={() => setSelectedSlotId(s.id)}
                        className="accent-[#7652D6]"
                      />
                    </label>
                  ))}
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between rounded-xl bg-[#FFF9F0] px-3.5 py-2.5 text-xs font-bold">
              <span>Your Balance: {walletInfo.balance} Cr</span>
              <span className="text-[#7652D6]">After Booking: {walletInfo.balance - bookingModalOffer.credits} Cr</span>
            </div>

            <div className="mt-5 flex gap-3">
              <button
                onClick={() => setBookingModalOffer(null)}
                className="flex-1 rounded-xl border border-[#C8B5F5] py-2.5 text-xs font-bold text-[#29243A]"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmBooking}
                className="flex-1 rounded-xl bg-[#7652D6] py-2.5 text-xs font-bold text-white shadow hover:bg-[#51359B]"
              >
                Confirm Booking
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================================
          MODAL 2: RATE MENTOR MODAL (1-5 STARS)
         ====================================================================== */}
      {ratingModalBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#29243A]/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-3xl border border-[#C8B5F5] bg-white p-6 text-center shadow-2xl">
            <h3 className="text-lg font-extrabold text-[#29243A]">Rate Completed Session</h3>
            <p className="mt-1 text-xs text-[#29243A]/75">{ratingModalBooking.skillTitle}</p>

            <div className="my-5 flex justify-center gap-2">
              {[1, 2, 3, 4, 5].map((num) => (
                <button
                  key={num}
                  onClick={() => setRatingStars(num)}
                  className={`flex h-11 w-11 items-center justify-center rounded-2xl border text-base font-extrabold transition ${
                    ratingStars >= num
                      ? 'border-[#F5B841] bg-[#FFF9F0] text-[#51359B]'
                      : 'border-[#C8B5F5] bg-white text-[#29243A]/40'
                  }`}
                >
                  {num}★
                </button>
              ))}
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setRatingModalBooking(null)}
                className="flex-1 rounded-xl border border-[#C8B5F5] py-2.5 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitRating}
                className="flex-1 rounded-xl bg-[#7652D6] py-2.5 text-xs font-bold text-white"
              >
                Submit Rating
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================================
          MODAL 3: RESET DEMO DATA CONFIRMATION
         ====================================================================== */}
      {confirmResetOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#29243A]/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-3xl border border-[#C8B5F5] bg-white p-6 shadow-2xl">
            <h3 className="text-lg font-extrabold text-[#29243A]">Reset Demo Data?</h3>
            <p className="mt-2 text-xs leading-relaxed text-[#29243A]/75">
              This will restore all 4 demo members, reset wallets to 10 credits, and restore original offers, slots, and ratings.
            </p>
            <div className="mt-5 flex gap-3">
              <button
                onClick={() => setConfirmResetOpen(false)}
                className="flex-1 rounded-xl border border-[#C8B5F5] py-2.5 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmReset}
                className="flex-1 rounded-xl bg-[#7652D6] py-2.5 text-xs font-bold text-white"
              >
                Confirm Reset
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================================
          MODAL 4: 20-POINT AUTOMATED AUDIT RESULTS
         ====================================================================== */}
      {auditModalResults && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#29243A]/50 p-4 backdrop-blur-sm">
          <div className="flex max-h-[85vh] w-full max-w-2xl flex-col rounded-3xl border border-[#C8B5F5] bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#C8B5F5]/50 pb-3">
              <div>
                <h3 className="text-lg font-extrabold text-[#29243A]">
                  SkillSwap 20-Point Business Rule Audit
                </h3>
                <p className="text-xs font-bold text-[#7652D6]">
                  Passed {auditModalResults.filter((r) => r.passed).length} / {auditModalResults.length} Mandatory Checks
                </p>
              </div>
              <button onClick={() => setAuditModalResults(null)} className="rounded-lg p-1">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 flex-1 space-y-2 overflow-y-auto pr-1">
              {auditModalResults.map((r) => (
                <div
                  key={r.id}
                  className="flex items-start justify-between gap-3 rounded-xl border border-[#C8B5F5]/50 bg-[#FBFAF7] px-3.5 py-2.5 text-xs"
                >
                  <div>
                    <p className="font-bold text-[#29243A]">
                      #{r.id}. {r.label}
                    </p>
                    <p className="text-[11px] text-[#29243A]/65">{r.detail}</p>
                  </div>
                  <span className="shrink-0 rounded-lg bg-[#B8DCCB]/50 px-2 py-0.5 font-extrabold text-[#29243A]">
                    {r.passed ? 'PASS' : 'FAIL'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
