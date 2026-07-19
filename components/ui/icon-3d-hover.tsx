'use client';

import React, { useState, useRef } from 'react';
import { motion, MotionConfigContext, LayoutGroup } from 'framer-motion';

// Types
interface Props {
  heading?: string;
  text?: string;
  variant?: 'Default' | 'Hover';
  className?: string;
  style?: React.CSSProperties;
  width?: number;
  height?: number;
}

// Transitions
const transition1 = {
  bounce: 0,
  delay: 0,
  duration: 0.4,
  type: "spring" as const
};

const transition2 = {
  delay: 0,
  duration: 0.4,
  ease: [0.44, 0, 0.56, 1] as [number, number, number, number],
  type: "tween" as const
};

const transformTemplate1 = (_: any, t: string) => `translate(-50%, -50%) ${t}`;

// Transition wrapper component
const Transition: React.FC<{ value: any; children: React.ReactNode }> = ({ value, children }) => {
  const config = React.useContext(MotionConfigContext);
  const transition = value ?? config.transition;
  const contextValue = React.useMemo(() => ({ ...config, transition }), [JSON.stringify(transition)]);

  return (
    <MotionConfigContext.Provider value={contextValue}>
      {children}
    </MotionConfigContext.Provider>
  );
};

const Variants = motion.create(React.Fragment);

export const IconHover3D: React.FC<Props> = ({
  heading = "Start Building",
  text = "Connect to our high-speed endpoint in 2 minutes. Tap to contact us and get up to $500K overdraft.",
  variant = 'Default',
  className = "",
  style = {},
  width = 600, 
  height = 150,
  ...restProps
}) => {
  const [currentVariant, setCurrentVariant] = useState<'Default' | 'Hover'>(variant);
  const [gestureState, setGestureState] = useState({ isHovered: false });
  const refBinding = useRef<HTMLDivElement>(null);
  const defaultLayoutId = React.useId();

  const isHoverVariant = currentVariant === 'Hover';
  const variants = [currentVariant === 'Default' ? 'GPnJri30y' : 'zEwHlJ7zp'];

  const handleMouseEnter = async () => {
    setGestureState({ isHovered: true });
    setCurrentVariant('Hover');
  };

  const handleMouseLeave = async () => {
    setGestureState({ isHovered: false });
    setCurrentVariant('Default');
  };

  const cubeSliceVariants = {
    default: {
      "--border-color": "rgba(255, 255, 255, 0.25)"
    },
    zEwHlJ7zp: {
      "--border-color": "#84E0F7" // Cyan accent color
    }
  };

  // Transition for the title text overlay
  const titleTransition = {
    duration: 0.3,
    ease: [0.25, 0.46, 0.45, 0.94], 
    type: "tween" as const
  };

  const sliceCubeVariants = {
    zEwHlJ7zp: {
      rotateX: -28,
      rotateY: -43,
      scale: 1.1
    }
  };

  const cornerScaleVariants = {
    default: {
      scale: 1,
      borderColor: "rgba(255, 255, 255, 0.35)"
    },
    zEwHlJ7zp: {
      scale: 2.2,
      borderColor: "#84E0F7" // Cyan accent color on hover
    }
  };

  return (
    <div style={{ width: '100%', maxWidth: width, height: 'auto', minHeight: height, position: 'relative' }}>
      <LayoutGroup id={defaultLayoutId}>
        <Variants animate={variants} initial={false}>
          <Transition value={transition1}>
            <motion.div
              {...restProps}
              className={`icon-hover-3d ${className}`}
              data-framer-name="Default"
              data-highlight={true}
              ref={refBinding}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={currentVariant === 'Hover' ? handleMouseLeave : undefined}
              style={{
                backgroundColor: "transparent",
                alignContent: "center",
                alignItems: "center",
                display: "flex",
                flexDirection: "row",
                flexWrap: "nowrap",
                gap: "30px",
                height: "100%",
                justifyContent: "flex-start",
                overflow: "visible",
                padding: "0px",
                position: "relative",
                width: "100%",
                borderRadius: "0px",
                border: "none",
                cursor: "pointer",
                boxSizing: "border-box",
                ...style
              }}
            >
              {/* Icon Container */}
              <motion.div
                className="icon-container"
                data-framer-name="Icon"
                style={{
                  alignContent: "center",
                  alignItems: "center",
                  display: "flex",
                  flex: "none",
                  flexDirection: "row",
                  flexWrap: "nowrap",
                  gap: "10px",
                  height: "80px",
                  justifyContent: "center",
                  overflow: "visible",
                  padding: "0px",
                  position: "relative",
                  width: "80px",
                  zIndex: 1,
                  border: "none"
                }}
              >
                {/* BG Container */}
                <motion.div
                  className="bg-container"
                  data-framer-name="BG"
                  style={{
                    flex: "none",
                    height: "348px",
                    overflow: "visible",
                    position: "relative",
                    width: "348px",
                    zIndex: 2,
                    scale: 0.22 
                  }}
                >
                  {/* Slice Cube */}
                  <motion.div
                    className="slice-cube"
                    data-framer-name="Slice Cube"
                    style={{
                      alignContent: "center",
                      alignItems: "center",
                      display: "flex",
                      flex: "none",
                      flexDirection: "column",
                      flexWrap: "nowrap",
                      gap: "28px",
                      height: "min-content",
                      justifyContent: "center",
                      left: "50%",
                      overflow: "visible",
                      padding: "0px",
                      position: "absolute",
                      top: "50%",
                      transformStyle: "preserve-3d",
                      width: "min-content",
                      zIndex: 3,
                      rotate: 49,
                      rotateX: 23,
                      rotateY: 33,
                      scale: 0.7,
                      transformPerspective: 1200
                    }}
                    transformTemplate={transformTemplate1}
                    variants={sliceCubeVariants}
                    animate={isHoverVariant ? 'zEwHlJ7zp' : 'default'}
                  >
                    {/* Slice 1 */}
                    <Transition value={transition2}>
                      <motion.div
                        className="slice-1"
                        data-framer-name="Slice 1"
                        style={{
                          alignContent: "center",
                          alignItems: "center",
                          display: "flex",
                          flex: "none",
                          flexDirection: "row",
                          flexWrap: "nowrap",
                          gap: "10px",
                          height: "min-content",
                          justifyContent: "center",
                          overflow: "visible",
                          padding: "0px",
                          position: "relative",
                          transformStyle: "preserve-3d",
                          width: "min-content"
                        }}
                      >
                        {/* Front */}
                        <motion.div
                          style={{
                            height: "34px",
                            width: "240px", 
                            border: "4px solid var(--border-color, rgba(255, 255, 255, 0.25))",
                            backgroundColor: "#151516",
                            zIndex: 120,
                            transition: "border-color 0.3s ease"
                          }}
                          variants={cubeSliceVariants}
                          animate={isHoverVariant ? 'zEwHlJ7zp' : 'default'}
                        />
                        {/* Back */}
                        <motion.div
                          style={{
                            bottom: "0px",
                            position: "absolute",
                            right: "0px",
                            top: "0px",
                            width: "240px",
                            zIndex: 1,
                            border: "4px solid var(--border-color, rgba(255, 255, 255, 0.25))",
                            backgroundColor: "#151516",
                            rotateY: 180,
                            transition: "border-color 0.3s ease"
                          }}
                          variants={cubeSliceVariants}
                          animate={isHoverVariant ? 'zEwHlJ7zp' : 'default'}
                        />
                        {/* Right */}
                        <motion.div
                          style={{
                            bottom: "0px",
                            left: "120px",
                            position: "absolute",
                            top: "0px",
                            width: "240px",
                            zIndex: 1,
                            border: "4px solid var(--border-color, rgba(255, 255, 255, 0.25))",
                            backgroundColor: "#151516",
                            rotateY: 90,
                            transition: "border-color 0.3s ease"
                          }}
                          variants={cubeSliceVariants}
                          animate={isHoverVariant ? 'zEwHlJ7zp' : 'default'}
                        />
                        {/* Left */}
                        <motion.div
                          style={{
                            bottom: "0px",
                            position: "absolute",
                            right: "120px",
                            top: "0px",
                            width: "240px",
                            zIndex: 1,
                            border: "4px solid var(--border-color, rgba(255, 255, 255, 0.25))",
                            backgroundColor: "#151516",
                            rotateY: -90,
                            transition: "border-color 0.3s ease"
                          }}
                          variants={cubeSliceVariants}
                          animate={isHoverVariant ? 'zEwHlJ7zp' : 'default'}
                        />
                        {/* Top */}
                        <motion.div
                          style={{
                            height: "240px",
                            left: "0px",
                            position: "absolute",
                            right: "0px",
                            top: "-120px",
                            zIndex: 1,
                            border: "4px solid var(--border-color, rgba(255, 255, 255, 0.25))",
                            backgroundColor: "#151516",
                            rotateX: 90,
                            transition: "border-color 0.3s ease"
                          }}
                          variants={cubeSliceVariants}
                          animate={isHoverVariant ? 'zEwHlJ7zp' : 'default'}
                        />
                        {/* Bottom */}
                        <motion.div
                          style={{
                            height: "240px",
                            left: "0px",
                            position: "absolute",
                            right: "0px",
                            top: "-86px",
                            zIndex: 1,
                            border: "4px solid var(--border-color, rgba(255, 255, 255, 0.25))",
                            backgroundColor: "#151516",
                            rotateX: 90,
                            transition: "border-color 0.3s ease"
                          }}
                          variants={cubeSliceVariants}
                          animate={isHoverVariant ? 'zEwHlJ7zp' : 'default'}
                        />
                      </motion.div>
                    </Transition>

                    {/* Slice 2 */}
                    <Transition value={transition2}>
                      <motion.div
                        className="slice-2"
                        data-framer-name="Slice 2"
                        style={{
                          alignContent: "center",
                          alignItems: "center",
                          display: "flex",
                          flex: "none",
                          flexDirection: "row",
                          flexWrap: "nowrap",
                          gap: "10px",
                          height: "min-content",
                          justifyContent: "center",
                          overflow: "visible",
                          padding: "0px",
                          position: "relative",
                          transformStyle: "preserve-3d",
                          width: "min-content"
                        }}
                      >
                        {/* Front */}
                        <motion.div
                          style={{
                            height: "34px",
                            width: "240px", 
                            border: "4px solid var(--border-color, rgba(255, 255, 255, 0.25))",
                            backgroundColor: "#151516",
                            zIndex: 120,
                            transition: "border-color 0.3s ease"
                          }}
                          variants={cubeSliceVariants}
                          animate={isHoverVariant ? 'zEwHlJ7zp' : 'default'}
                        />
                        {/* Back */}
                        <motion.div
                          style={{
                            bottom: "0px",
                            position: "absolute",
                            right: "0px",
                            top: "0px",
                            width: "240px",
                            zIndex: 1,
                            border: "4px solid var(--border-color, rgba(255, 255, 255, 0.25))",
                            backgroundColor: "#151516",
                            rotateY: 180,
                            transition: "border-color 0.3s ease"
                          }}
                          variants={cubeSliceVariants}
                          animate={isHoverVariant ? 'zEwHlJ7zp' : 'default'}
                        />
                        {/* Right */}
                        <motion.div
                          style={{
                            bottom: "0px",
                            left: "120px",
                            position: "absolute",
                            top: "0px",
                            width: "240px",
                            zIndex: 1,
                            border: "4px solid var(--border-color, rgba(255, 255, 255, 0.25))",
                            backgroundColor: "#151516",
                            rotateY: 90,
                            transition: "border-color 0.3s ease"
                          }}
                          variants={cubeSliceVariants}
                          animate={isHoverVariant ? 'zEwHlJ7zp' : 'default'}
                        />
                        {/* Left */}
                        <motion.div
                          style={{
                            bottom: "0px",
                            position: "absolute",
                            right: "120px",
                            top: "0px",
                            width: "240px",
                            zIndex: 1,
                            border: "4px solid var(--border-color, rgba(255, 255, 255, 0.25))",
                            backgroundColor: "#151516",
                            rotateY: -90,
                            transition: "border-color 0.3s ease"
                          }}
                          variants={cubeSliceVariants}
                          animate={isHoverVariant ? 'zEwHlJ7zp' : 'default'}
                        />
                        {/* Top */}
                        <motion.div
                          style={{
                            height: "240px",
                            left: "0px",
                            position: "absolute",
                            right: "0px",
                            top: "-120px",
                            zIndex: 1,
                            border: "4px solid var(--border-color, rgba(255, 255, 255, 0.25))",
                            backgroundColor: "#151516",
                            rotateX: 90,
                            transition: "border-color 0.3s ease"
                          }}
                          variants={cubeSliceVariants}
                          animate={isHoverVariant ? 'zEwHlJ7zp' : 'default'}
                        />
                        {/* Bottom */}
                        <motion.div
                          style={{
                            height: "240px",
                            left: "0px",
                            position: "absolute",
                            right: "0px",
                            top: "-86px",
                            zIndex: 1,
                            border: "4px solid var(--border-color, rgba(255, 255, 255, 0.25))",
                            backgroundColor: "#151516",
                            rotateX: 90,
                            transition: "border-color 0.3s ease"
                          }}
                          variants={cubeSliceVariants}
                          animate={isHoverVariant ? 'zEwHlJ7zp' : 'default'}
                        />
                      </motion.div>
                    </Transition>

                    {/* Slice 3 */}
                    <Transition value={transition2}>
                      <motion.div
                        className="slice-3"
                        data-framer-name="Slice 3"
                        style={{
                          alignContent: "center",
                          alignItems: "center",
                          display: "flex",
                          flex: "none",
                          flexDirection: "row",
                          flexWrap: "nowrap",
                          gap: "10px",
                          height: "min-content",
                          justifyContent: "center",
                          overflow: "visible",
                          padding: "0px",
                          position: "relative",
                          transformStyle: "preserve-3d",
                          width: "min-content"
                        }}
                      >
                        {/* Front */}
                        <motion.div
                          style={{
                            height: "34px",
                            width: "240px", 
                            border: "4px solid var(--border-color, rgba(255, 255, 255, 0.25))",
                            backgroundColor: "#151516",
                            zIndex: 120,
                            transition: "border-color 0.3s ease"
                          }}
                          variants={cubeSliceVariants}
                          animate={isHoverVariant ? 'zEwHlJ7zp' : 'default'}
                        />
                        {/* Back */}
                        <motion.div
                          style={{
                            bottom: "0px",
                            position: "absolute",
                            right: "0px",
                            top: "0px",
                            width: "240px",
                            zIndex: 1,
                            border: "4px solid var(--border-color, rgba(255, 255, 255, 0.25))",
                            backgroundColor: "#151516",
                            rotateY: 180,
                            transition: "border-color 0.3s ease"
                          }}
                          variants={cubeSliceVariants}
                          animate={isHoverVariant ? 'zEwHlJ7zp' : 'default'}
                        />
                        {/* Right */}
                        <motion.div
                          style={{
                            bottom: "0px",
                            left: "120px",
                            position: "absolute",
                            top: "0px",
                            width: "240px",
                            zIndex: 1,
                            border: "4px solid var(--border-color, rgba(255, 255, 255, 0.25))",
                            backgroundColor: "#151516",
                            rotateY: 90,
                            transition: "border-color 0.3s ease"
                          }}
                          variants={cubeSliceVariants}
                          animate={isHoverVariant ? 'zEwHlJ7zp' : 'default'}
                        />
                        {/* Left */}
                        <motion.div
                          style={{
                            bottom: "0px",
                            position: "absolute",
                            right: "120px",
                            top: "0px",
                            width: "240px",
                            zIndex: 1,
                            border: "4px solid var(--border-color, rgba(255, 255, 255, 0.25))",
                            backgroundColor: "#151516",
                            rotateY: -90,
                            transition: "border-color 0.3s ease"
                          }}
                          variants={cubeSliceVariants}
                          animate={isHoverVariant ? 'zEwHlJ7zp' : 'default'}
                        />
                        {/* Top */}
                        <motion.div
                          style={{
                            height: "240px",
                            left: "0px",
                            position: "absolute",
                            right: "0px",
                            top: "-120px",
                            zIndex: 1,
                            border: "4px solid var(--border-color, rgba(255, 255, 255, 0.25))",
                            backgroundColor: "#151516",
                            rotateX: 90,
                            transition: "border-color 0.3s ease"
                          }}
                          variants={cubeSliceVariants}
                          animate={isHoverVariant ? 'zEwHlJ7zp' : 'default'}
                        />
                        {/* Bottom */}
                        <motion.div
                          style={{
                            height: "240px",
                            left: "0px",
                            position: "absolute",
                            right: "0px",
                            top: "-86px",
                            zIndex: 1,
                            border: "4px solid var(--border-color, rgba(255, 255, 255, 0.25))",
                            backgroundColor: "#151516",
                            rotateX: 90,
                            transition: "border-color 0.3s ease"
                          }}
                          variants={cubeSliceVariants}
                          animate={isHoverVariant ? 'zEwHlJ7zp' : 'default'}
                        />
                      </motion.div>
                    </Transition>
                  </motion.div>
                  {/* Corner elements */}
                  <motion.div
                    style={{
                      height: "24px",
                      left: isHoverVariant ? "-6px" : "14px",
                      position: "absolute",
                      top: isHoverVariant ? "-6px" : "14px",
                      width: "24px",
                      zIndex: 2,
                      borderLeftWidth: "4px",
                      borderTopWidth: "4px",
                      borderStyle: "solid"
                    }}
                    variants={cornerScaleVariants}
                    animate={isHoverVariant ? 'zEwHlJ7zp' : 'default'}
                  />
                  <motion.div
                    style={{
                      height: "24px",
                      left: isHoverVariant ? "-6px" : "14px",
                      position: "absolute",
                      top: isHoverVariant ? "330px" : "310px",
                      width: "24px",
                      zIndex: 2,
                      borderLeftWidth: "4px",
                      borderBottomWidth: "4px",
                      borderStyle: "solid"
                    }}
                    variants={cornerScaleVariants}
                    animate={isHoverVariant ? 'zEwHlJ7zp' : 'default'}
                  />
                  <motion.div
                    style={{
                      bottom: isHoverVariant ? "-6px" : "14px",
                      height: "24px",
                      position: "absolute",
                      right: isHoverVariant ? "-6px" : "14px",
                      width: "24px",
                      zIndex: 2,
                      borderRightWidth: "4px",
                      borderBottomWidth: "4px",
                      borderStyle: "solid"
                    }}
                    variants={cornerScaleVariants}
                    animate={isHoverVariant ? 'zEwHlJ7zp' : 'default'}
                  />
                  <motion.div
                    style={{
                      height: "24px",
                      position: "absolute",
                      right: isHoverVariant ? "-6px" : "14px",
                      top: isHoverVariant ? "-6px" : "14px",
                      width: "24px",
                      zIndex: 2,
                      borderRightWidth: "4px",
                      borderTopWidth: "4px",
                      borderStyle: "solid"
                    }}
                    variants={cornerScaleVariants}
                    animate={isHoverVariant ? 'zEwHlJ7zp' : 'default'}
                  />
                </motion.div>
              </motion.div>

              {/* Content */}
              <motion.div
                className="content"
                data-framer-name="Content"
                style={{
                  alignContent: "flex-start",
                  alignItems: "flex-start",
                  display: "flex",
                  flex: "1 1 auto",
                  flexDirection: "column",
                  flexWrap: "nowrap",
                  gap: "6px", 
                  height: "min-content",
                  justifyContent: "center",
                  overflow: "hidden",
                  padding: "0px",
                  position: "relative"
                }}
              >
                {/* Text Container */}
                <motion.div
                  className="text-container"
                  data-framer-name="Text"
                  style={{
                    alignContent: "center",
                    alignItems: "center",
                    display: "flex",
                    flex: "none",
                    flexDirection: "row",
                    flexWrap: "nowrap",
                    gap: "10px",
                    height: "32px", 
                    justifyContent: "flex-start",
                    overflow: "visible",
                    padding: "0px",
                    position: "relative",
                  }}
                >
                  {/* Heading Text */}
                  <motion.div
                    style={{
                      flex: "none",
                      height: "32px",
                      position: "relative",
                      whiteSpace: "pre",
                      width: "auto",
                      fontFamily: "FoundryGridnik, var(--font-foundry), sans-serif",
                      fontWeight: "500",
                      fontSize: "18px",
                      letterSpacing: "-0.03em",
                      textTransform: "uppercase",
                      userSelect: "none",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      overflow: "visible"
                    }}
                  >
                    <motion.span
                      style={{ position: "relative", zIndex: 1 }}
                      animate={{ color: isHoverVariant ? "#84E0F7" : "#FCFCF4" }}
                      transition={titleTransition}
                    >
                      {heading}
                    </motion.span>
                  </motion.div>
                </motion.div>

                {/* Description Text */}
                <motion.div
                  style={{
                    flex: "none",
                    height: "auto",
                    position: "relative",
                    whiteSpace: "pre-wrap",
                    width: "100%", 
                    wordBreak: "break-word",
                    wordWrap: "break-word",
                    fontFamily: "FoundryGridnik, var(--font-foundry), sans-serif",
                    fontWeight: "500",
                    fontSize: "14px", 
                    lineHeight: "1.4em", 
                    textTransform: "uppercase",
                    color: "rgba(255, 255, 255, 0.6)",
                    userSelect: "none"
                  }}
                >
                  {text}
                </motion.div>
              </motion.div>
            </motion.div>
          </Transition>
        </Variants>
      </LayoutGroup>
    </div>
  );
};
