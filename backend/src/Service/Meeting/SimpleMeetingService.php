<?php

namespace App\Service\Meeting;

use App\Entity\Session;
use App\Entity\User;

/**
 * Jitsi Meet implementation of MeetingServiceInterface.
 *
 * Room naming: skillexchange-session-{id}
 * - Deterministic: same session always → same room.
 * - Unique: different sessions → different rooms.
 * - Generated from the session ID so the frontend never needs to invent room names.
 *
 * Uses the public Jitsi Meet deployment (meet.jit.si). No account or API key required.
 * The frontend embeds the room via the Jitsi IFrame API; this service simply provides
 * the canonical room name and a convenience URL for external/fallback links.
 */
class SimpleMeetingService implements MeetingServiceInterface
{
    private const JITSI_BASE = 'https://meet.jit.si';

    /**
     * Return the canonical Jitsi room name for a session.
     * Always deterministic — same session ID → same name.
     */
    public function getRoomName(Session $session): string
    {
        return \sprintf('skillexchange-session-%d', $session->getId() ?? 0);
    }

    /**
     * Return the public Jitsi meeting URL for a session.
     * Stored on the Session entity after first accept so the serializer can expose it.
     */
    public function createMeeting(Session $session): string
    {
        return \sprintf('%s/%s', self::JITSI_BASE, $this->getRoomName($session));
    }

    public function getMeetingLink(Session $session): string
    {
        // Always return the deterministic URL regardless of what's stored.
        return $this->createMeeting($session);
    }

    /**
     * Returns a Jitsi URL pre-populated with the participant's display name.
     * The #userInfo.displayName fragment is supported by meet.jit.si's IFrame API.
     */
    public function joinMeeting(Session $session, User $user): string
    {
        return \sprintf(
            '%s#userInfo.displayName="%s"',
            $this->createMeeting($session),
            urlencode($user->getUsername() ?? 'Participant')
        );
    }
}
