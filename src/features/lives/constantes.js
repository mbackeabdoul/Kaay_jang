import { RoomEvent } from 'livekit-client'

// À chaque événement, on redessine la salle (arrivée, départ, micro, caméra, qui parle...)
export const EVENEMENTS_QUI_REDESSINENT = [
  RoomEvent.ParticipantConnected,
  RoomEvent.ParticipantDisconnected,
  RoomEvent.ParticipantNameChanged,
  RoomEvent.TrackSubscribed,
  RoomEvent.TrackUnsubscribed,
  RoomEvent.TrackMuted,
  RoomEvent.TrackUnmuted,
  RoomEvent.LocalTrackPublished,
  RoomEvent.LocalTrackUnpublished,
  RoomEvent.ActiveSpeakersChanged,
  RoomEvent.TrackPublished,
  RoomEvent.TrackUnpublished,
  RoomEvent.ConnectionStateChanged,
  RoomEvent.ConnectionQualityChanged,
]

export const MESSAGES_GARDES = 200
export const REACTIONS = ['👍', '👏', '❤️', '😂', '🎉']
