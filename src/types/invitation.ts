export interface InvitationConfig {
  id: string;
  presetLabel: string;
  loungeTitle: string;
  invitationTitle: string;
  subtitle: string;
  quizLabel: string;
  questionText: string;
  questionVisual: string;
  hintText: string;
  validAnswers: string[];
  revealMessage: string;
  eventDate: string;
  eventLocation: string;
  hostNote: string;
}

export interface IssuedTicket {
  playerName: string;
  serialCode: string;
  issuedAt: string;
}
