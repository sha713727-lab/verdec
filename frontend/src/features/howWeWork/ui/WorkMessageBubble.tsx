import type { CssCustomProperties } from "@/shared/lib/cssCustomProperties";

import type { WorkTile } from "../model/workMessageTypes";
import styles from "./WorkMessageBubble.module.css";

type WorkMessageBubbleProps = {
  tile: WorkTile;
};

export function WorkMessageBubble({ tile }: WorkMessageBubbleProps) {
  const style: CssCustomProperties = {
    "--w": tile.w,
    "--h": tile.h,
    "--z": tile.z,
  };

  return (
    <div
      className={styles.tile}
      data-tile={tile.id}
      data-type={tile.type}
      data-state="intact"
      style={style}
      aria-hidden="true"
    >
      <div className={styles.face} data-face>
        {tile.type === "Q" ? (
          <>
            <span className={styles.sender}>{tile.sender}</span>
            <span className={styles.message}>{tile.text}</span>
          </>
        ) : (
          <span className={styles.message}>{tile.text}</span>
        )}
        <time className={styles.time} dateTime={tile.time}>
          {tile.time}
        </time>
      </div>
    </div>
  );
}
