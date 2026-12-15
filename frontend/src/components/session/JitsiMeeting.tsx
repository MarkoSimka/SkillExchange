import { useEffect, useRef } from "react";

declare global {
  interface Window {
    JitsiMeetExternalAPI?: any;
  }
}

interface JitsiMeetingProps {
  roomName: string;
  displayName: string;
  email?: string;
  onLeave?: () => void;
  className?: string;
}

export function JitsiMeeting({
  roomName,
  displayName,
  email,
  onLeave,
  className = "w-full h-full min-h-[500px]",
}: JitsiMeetingProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const apiRef = useRef<any>(null);

  useEffect(() => {
    let isCancelled = false;

    const loadScript = (): Promise<void> => {
      if (window.JitsiMeetExternalAPI) {
        return Promise.resolve();
      }

      return new Promise((resolve, reject) => {
        const existingScript = document.getElementById(
          "jitsi-external-api-script",
        );
        if (existingScript) {
          existingScript.addEventListener("load", () => resolve());
          existingScript.addEventListener("error", () =>
            reject(new Error("Failed to load Jitsi script")),
          );
          return;
        }

        const script = document.createElement("script");
        script.id = "jitsi-external-api-script";
        script.src = "https://meet.jit.si/external_api.js";
        script.async = true;
        script.onload = () => resolve();
        script.onerror = () => reject(new Error("Failed to load Jitsi script"));
        document.body.appendChild(script);
      });
    };

    loadScript()
      .then(() => {
        if (
          isCancelled ||
          !containerRef.current ||
          !window.JitsiMeetExternalAPI
        ) {
          return;
        }

        if (apiRef.current) {
          apiRef.current.dispose();
          apiRef.current = null;
        }

        const domain = "meet.jit.si";
        const options = {
          roomName,
          parentNode: containerRef.current,
          userInfo: {
            displayName,
            email,
          },
          configOverwrite: {
            startWithAudioMuted: false,
            startWithVideoMuted: false,
            prejoinPageEnabled: false,
            disableDeepLinking: true,
          },
          interfaceConfigOverwrite: {
            TOOLBAR_BUTTONS: [
              "microphone",
              "camera",
              "closedcaptions",
              "desktop",
              "fullscreen",
              "fodeviceselection",
              "hangup",
              "profile",
              "chat",
              "recording",
              "settings",
              "raisehand",
              "videoquality",
              "filmstrip",
              "tileview",
              "select-background",
            ],
            SHOW_JITSI_WATERMARK: false,
            SHOW_WATERMARK_FOR_GUESTS: false,
          },
          width: "100%",
          height: "100%",
        };

        const api = new window.JitsiMeetExternalAPI(domain, options);
        apiRef.current = api;

        const iframe = api.getIFrame?.();
        if (iframe) {
          iframe.style.width = "100%";
          iframe.style.height = "88vh";
          iframe.style.border = "0";
          iframe.setAttribute(
            "allow",
            "camera; microphone; display-capture; fullscreen; accelerometer; gyroscope",
          );
          iframe.setAttribute("allowfullscreen", "true");
        }

        api.addEventListener("videoConferenceLeft", () => {
          onLeave?.();
        });
      })
      .catch((err) => {
        console.error("Jitsi Meet loading error:", err);
      });

    return () => {
      isCancelled = true;
      if (apiRef.current) {
        apiRef.current.dispose();
        apiRef.current = null;
      }
    };
  }, [roomName, displayName, email, onLeave]);

  return (
    <div
      ref={containerRef}
      className={`relative rounded-xl overflow-hidden bg-surface-container-lowest border border-outline-variant shadow-sm ${className}`}
    />
  );
}
