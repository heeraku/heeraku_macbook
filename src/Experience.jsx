import {
  Text,
  Html,
  ContactShadows,
  PresentationControls,
  Float,
  Environment,
} from "@react-three/drei";
import { useControls } from "leva";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Macbook from "./Macbook";
import { gsap } from "gsap";
// import Macbook2 from './Macbook2';
import Fox from "./Fox";

export default function Experience() {
  const { color } = useControls("font", {
    color: "#301E67",
  });

  const backgroundColor = useControls("background", {
    value: "#A084DC",
  });

  const { appear, open, connect, frame, ending } = useControls("controls", {
    appear: false,
    open: false,
    connect: false,
    frame: false,
    ending: false,
  });

  // const env = useControls("environment", {
  //   value: {
  //     options: ["city"],
  //   },
  // });

  const [position, setPosition] = useState(-20);
  const [text, setText] = useState("Hello React Three Fiber");

  const titleRef = useRef();
  const textRef = useRef();

  const disappearAnimation = (ref, scale) => {
    gsap.to(ref.current.scale, {
      x: scale,
      y: scale,
      z: scale,
      duration: 0.2,
    });
    return () => {};
  };
  const disappearAnimationReverse = (ref) => {
    gsap.to(ref.current.scale, {
      x: 0,
      y: 0,
      z: 0,
      duration: 0.2,
    });
    return () => {};
  };

  const appearAnimation = (po) => {
    gsap.to(textRef.current.position, {
      y: po,
      duration: 0.4,
    });
    return () => {};
  };

  useEffect(() => {
    if (!appear) {
      disappearAnimation(titleRef, 1);
      appearAnimation(10);
    } else if (appear) {
      disappearAnimation(titleRef, 0);
      appearAnimation(-0.5);
    } else {
      return;
    }
  }, [appear]);

  useEffect(() => {
    if (appear && position < -1.2) {
      setPosition(position + 0.02);
    } else if (!appear && position > -10) {
      setPosition(position - 0.02);
    } else {
      return;
    }
  }, [appear, position]);

  useEffect(() => {
    if (ending) {
      setText("Thank you");
    } else {
      setText("Hello React Three Fiber");
    }
  }, [ending]);

  return (
    <>
      {/* <Environment preset={env.value} /> */}
      <ambientLight intensity={0.2} />
      <pointLight position={[0, 2, 0]} intensity={2} />
      <color
        args={[!ending ? backgroundColor.value : "#03001C"]}
        attach="background"
      />

      <PresentationControls
        global
        rotation={[0.13, -0.1, 0]}
        polar={[-0.4, 0.2]}
        azimuth={[-1, 0.75]}
        config={{ mass: 2, tension: 400 }}
        snap={{ mass: 4, tension: 400 }}
      >
        <Float rotationIntensity={ending ? 1 : 0.4}>
          {open && connect && (
            <rectAreaLight
              width={2.5}
              height={1.65}
              intensity={65}
              color={"#F1DBBF"}
              rotation={[0.1, Math.PI, 0]}
              position={[0, 0.55, -1.55]}
            />
          )}
          {/* <primitive
                    object={computer.scene}
                    position-y = { -1.2 }
                >
                    { open && connect &&
                        <Html
                        transform
                        wrapperClass='htmlScreen'
                        distanceFactor={ 1.17 }
                        position={ [ 0, 1.56, -1.4 ] }
                        rotation-x={ -0.256 }
                        >
                            <iframe src="https://karabiner.tech/" />
                        </Html>
                    }
                </primitive> */}
          {!ending && (
            <Macbook
              position-y={position}
              open={open}
              connect={connect}
              frame={frame}
              ending={ending}
            ></Macbook>
          )}
          <Text
            font="./orbitron-v25-latin-regular.woff"
            position={[0.7, 0, -0.5]}
            rotation-y={-0.4}
            rotation-x={0}
            fontSize={0.5}
            maxWidth={!ending ? 2 : 10}
            color={!ending ? color : "#AACB73"}
            scale={1}
            ref={titleRef}
          >
            {text}
          </Text>
          <Text
            font="./orbitron-v25-latin-regular.woff"
            position={[2.5, 10, 0.5]}
            rotation-y={-1.2}
            rotation-x={-0.2}
            fontSize={0.2}
            color={"#ECA869"}
            ref={textRef}
          >
            Heerak Kim
          </Text>
        </Float>
      </PresentationControls>

      <ContactShadows position-y={-1.4} opacity={0.4} scale={5} blur={2.4} />
      {ending && <Fox position={[0, 0, 0]} />}
    </>
  );
}
