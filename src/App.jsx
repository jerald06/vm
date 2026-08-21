import { useEffect, useRef } from 'react'
import { Engine, Scene, ArcRotateCamera, HemisphericLight, Vector3, MeshBuilder, StandardMaterial, Color3 } from '@babylonjs/core'
import '@babylonjs/loaders'
import './App.css'

function App() {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (!canvasRef.current) return

    const engine = new Engine(canvasRef.current, true)
    
    const createScene = () => {
      const scene = new Scene(engine)
      scene.clearColor = new Color3(0.9, 0.9, 0.95)

      // Camera
      const camera = new ArcRotateCamera('camera', -Math.PI / 2, Math.PI / 3, 25, Vector3.Zero(), scene)
      camera.attachControl(canvasRef.current, true)
      camera.lowerRadiusLimit = 10
      camera.upperRadiusLimit = 50

      // Lighting
      const light = new HemisphericLight('light', new Vector3(0, 1, 0), scene)
      light.intensity = 0.8

      // Mall Floor
      const floor = MeshBuilder.CreateGround('floor', { width: 40, height: 40 }, scene)
      const floorMaterial = new StandardMaterial('floorMaterial', scene)
      floorMaterial.diffuseColor = new Color3(0.8, 0.8, 0.8)
      floor.material = floorMaterial

      // Mall Walls
      const wallMaterial = new StandardMaterial('wallMaterial', scene)
      wallMaterial.diffuseColor = new Color3(0.9, 0.85, 0.75)

      // Back wall
      const backWall = MeshBuilder.CreateBox('backWall', { width: 40, height: 8, depth: 0.5 }, scene)
      backWall.position = new Vector3(0, 4, -20)
      backWall.material = wallMaterial

      // Front wall
      const frontWall = MeshBuilder.CreateBox('frontWall', { width: 40, height: 8, depth: 0.5 }, scene)
      frontWall.position = new Vector3(0, 4, 20)
      frontWall.material = wallMaterial

      // Left wall
      const leftWall = MeshBuilder.CreateBox('leftWall', { width: 0.5, height: 8, depth: 40 }, scene)
      leftWall.position = new Vector3(-20, 4, 0)
      leftWall.material = wallMaterial

      // Right wall
      const rightWall = MeshBuilder.CreateBox('rightWall', { width: 0.5, height: 8, depth: 40 }, scene)
      rightWall.position = new Vector3(20, 4, 0)
      rightWall.material = wallMaterial

      // Shop 1
      const shop1Material = new StandardMaterial('shop1Material', scene)
      shop1Material.diffuseColor = new Color3(0.6, 0.4, 0.8)
      const shop1 = MeshBuilder.CreateBox('shop1', { width: 8, height: 6, depth: 6 }, scene)
      shop1.position = new Vector3(-12, 3, -15)
      shop1.material = shop1Material

      // Shop 2
      const shop2Material = new StandardMaterial('shop2Material', scene)
      shop2Material.diffuseColor = new Color3(0.4, 0.8, 0.6)
      const shop2 = MeshBuilder.CreateBox('shop2', { width: 8, height: 6, depth: 6 }, scene)
      shop2.position = new Vector3(12, 3, -15)
      shop2.material = shop2Material

      // Shop 3
      const shop3Material = new StandardMaterial('shop3Material', scene)
      shop3Material.diffuseColor = new Color3(0.8, 0.6, 0.4)
      const shop3 = MeshBuilder.CreateBox('shop3', { width: 8, height: 6, depth: 6 }, scene)
      shop3.position = new Vector3(-12, 3, 15)
      shop3.material = shop3Material

      // Shop 4
      const shop4Material = new StandardMaterial('shop4Material', scene)
      shop4Material.diffuseColor = new Color3(0.8, 0.4, 0.4)
      const shop4 = MeshBuilder.CreateBox('shop4', { width: 8, height: 6, depth: 6 }, scene)
      shop4.position = new Vector3(12, 3, 15)
      shop4.material = shop4Material

      // Central information desk
      const deskMaterial = new StandardMaterial('deskMaterial', scene)
      deskMaterial.diffuseColor = new Color3(0.3, 0.3, 0.5)
      const desk = MeshBuilder.CreateCylinder('desk', { diameter: 4, height: 1.2 }, scene)
      desk.position = new Vector3(0, 0.6, 0)
      desk.material = deskMaterial

      return scene
    }

    const scene = createScene()

    engine.runRenderLoop(() => {
      scene.render()
    })

    const handleResize = () => {
      engine.resize()
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      engine.dispose()
    }
  }, [])

  return (
    <div style={{ width: '100vw', height: '100vh', margin: 0, padding: 0, overflow: 'hidden' }}>
      <canvas
        ref={canvasRef}
        style={{ width: '100%', height: '100%', outline: 'none' }}
      />
      <div style={{
        position: 'absolute',
        top: '20px',
        left: '20px',
        background: 'rgba(255, 255, 255, 0.9)',
        padding: '15px',
        borderRadius: '8px',
        fontFamily: 'Arial, sans-serif',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ margin: '0 0 10px 0', color: '#333' }}>3D Virtual Mall</h2>
        <p style={{ margin: '0', color: '#666', fontSize: '14px' }}>
          Use mouse to rotate and zoom
        </p>
      </div>
    </div>
  )
}

export default App
