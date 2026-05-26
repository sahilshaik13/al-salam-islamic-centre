import React, { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

/**
 * PageTransition — wraps every routed screen and animates it on route change.
 *
 * Direction logic uses the navigation flow spec:
 *  - Forward links (push)        → slide in from the right
 *  - Backward links (push_back)  → slide in from the left
 *
 * We maintain a small history stack of visited paths. If the new path is
 * already in the stack we treat it as a "back" navigation.
 */
const FORWARD_ANIM = "page-slide-in";
const BACK_ANIM = "page-slide-in-back";

export default function PageTransition({ children }) {
  const location = useLocation();
  const historyRef = useRef([]);
  const [anim, setAnim] = useState(FORWARD_ANIM);
  const [pathKey, setPathKey] = useState(location.pathname);

  useEffect(() => {
    const stack = historyRef.current;
    const current = location.pathname;
    const lastIdx = stack.lastIndexOf(current);
    if (lastIdx >= 0 && lastIdx < stack.length - 1) {
      // Already visited — treat as back
      historyRef.current = stack.slice(0, lastIdx + 1);
      setAnim(BACK_ANIM);
    } else {
      historyRef.current = [...stack, current];
      setAnim(FORWARD_ANIM);
    }
    setPathKey(current + "-" + Date.now());
  }, [location.pathname]);

  return (
    <div
      key={pathKey}
      style={{
        animation: `${anim} 0.55s cubic-bezier(0.22, 0.8, 0.24, 1) both`,
        minHeight: "100vh",
        willChange: "transform, opacity",
      }}
    >
      {children}
    </div>
  );
}
