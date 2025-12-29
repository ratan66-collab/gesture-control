import cv2
import mediapipe as mp
import numpy as np
import os

class GestureController:
    def __init__(self):
        self.mp_hands = mp.solutions.hands
        self.hands = self.mp_hands.Hands(max_num_hands=1, min_detection_confidence=0.7)
        self.mp_draw = mp.solutions.drawing_utils
        self.min_dist = 20
        self.max_dist = 200

    def set_volume_mac(self, volume_percent):
        volume = max(0, min(100, int(volume_percent)))
        os.system(f"osascript -e 'set volume output volume {volume}'")

    def process_frame(self, frame):
        # Flip the frame horizontally for natural mirror effect
        frame = cv2.flip(frame, 1)

        # Convert frame from BGR to RGB for MediaPipe processing
        rgb_frame = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)

        # Process the RGB frame for hand landmarks
        result = self.hands.process(rgb_frame)
        
        volume_level = -1

        if result.multi_hand_landmarks:
            for hand_landmarks in result.multi_hand_landmarks:
                # Draw hand landmarks on the frame
                self.mp_draw.draw_landmarks(frame, hand_landmarks, self.mp_hands.HAND_CONNECTIONS)

                # Get frame dimensions
                h, w, _ = frame.shape

                # Get thumb tip and index finger tip landmarks (landmark indices 4 and 8)
                thumb_tip = hand_landmarks.landmark[4]
                index_tip = hand_landmarks.landmark[8]

                # Convert normalized coordinates (0 to 1) to pixel coordinates
                x1, y1 = int(thumb_tip.x * w), int(thumb_tip.y * h)
                x2, y2 = int(index_tip.x * w), int(index_tip.y * h)

                # Draw circles on thumb and index finger tips for visualization
                cv2.circle(frame, (x1, y1), 10, (255, 0, 0), cv2.FILLED)
                cv2.circle(frame, (x2, y2), 10, (255, 0, 0), cv2.FILLED)

                # Draw line connecting thumb and index finger tips
                cv2.line(frame, (x1, y1), (x2, y2), (255, 0, 255), 3)

                # Calculate Euclidean distance between thumb and index finger tips
                distance = np.hypot(x2 - x1, y2 - y1)
                
                # Map the distance to a volume range of 0 to 100%
                volume_level = np.interp(distance, [self.min_dist, self.max_dist], [0, 100])

                # Set system volume with the mapped volume level
                self.set_volume_mac(volume_level)

                # Display the volume percentage on the frame
                cv2.putText(frame, f'Volume: {int(volume_level)}%', (10, 50),
                            cv2.FONT_HERSHEY_SIMPLEX, 1, (0, 255, 0), 2)
        
        return frame, volume_level

if __name__ == "__main__":
    controller = GestureController()
    cap = cv2.VideoCapture(0)
    
    print("Starting Gesture Controller... Press 'q' to quit.")
    
    while True:
        success, frame = cap.read()
        if not success:
            break
            
        processed_frame, vol = controller.process_frame(frame)
        
        cv2.imshow('Gesture Controller Test', processed_frame)
        
        if cv2.waitKey(1) & 0xFF == ord('q'):
            break
            
    cap.release()
    cv2.destroyAllWindows()
