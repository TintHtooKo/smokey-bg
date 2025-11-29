import LiquidEther from "./components/LiquidEther";

export default function App() {
  return (
    <div style={{ width: '100%', height: '100vh', position: 'relative' }}>
    <LiquidEther
      colors={[ '#5A5667', '#5A5667', '#5A5667' ]}
      style={{
          position: "fixed",
          inset: 0,               
          width: "100vw",
          height: "100vh",
          pointerEvents: "none",  
          zIndex: -1,             
        }}
      mouseForce={20}
      cursorSize={100}
      isViscous={false}
      viscous={30}
      iterationsViscous={32}
      iterationsPoisson={32}
      resolution={0.5}
      isBounce={false}
      autoDemo={true}
      autoSpeed={0.5}
      autoIntensity={2.2}
      takeoverDuration={0.25}
      autoResumeDelay={3000}
      autoRampDuration={0.6}
    />
   <div style={{ position: "relative", zIndex: 1 }}>
        <h1 className="">hello</h1>
  </div>
    
</div>
  )
}
