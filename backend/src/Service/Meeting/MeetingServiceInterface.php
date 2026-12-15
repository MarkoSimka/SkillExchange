<?php

namespace App\Service\Meeting;

use App\Entity\Session;
use App\Entity\User;

interface MeetingServiceInterface
{
    /** Return the canonical Jitsi room name for a session (e.g. skillexchange-session-42). */
    public function getRoomName(Session $session): string;

    public function createMeeting(Session $session): string;

    public function getMeetingLink(Session $session): string;

    public function joinMeeting(Session $session, User $user): string;
}
