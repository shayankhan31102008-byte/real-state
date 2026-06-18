import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    
    // 1. Setup Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#FCFBFA"); // Subtle warm white luxury background

    // Create subtle warm fog to fade architectural elements nicely
    scene.fog = new THREE.FogExp2("#FCFBFA", 0.08);

    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    // Position camera slightly elevated pointing down like an architectural view
    camera.position.set(4, 3, 8);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // 2. Lights
    // Ambient light - highly diffuse
    const ambientLight = new THREE.AmbientLight("#FFFFFF", 0.7);
    scene.add(ambientLight);

    // Directional light - luxury gold accent light
    const goldLight = new THREE.DirectionalLight("#C9A96E", 1.8);
    goldLight.position.set(5, 8, 2);
    goldLight.castShadow = true;
    goldLight.shadow.mapSize.width = 1024;
    goldLight.shadow.mapSize.height = 1024;
    goldLight.shadow.bias = -0.001;
    scene.add(goldLight);

    // Accent blue/cool light for modern industrial high-contrast
    const coolLight = new THREE.DirectionalLight("#A5B4FC", 0.7);
    coolLight.position.set(-5, 4, -2);
    scene.add(coolLight);

    // Subtle soft bottom bounce light
    const bounceLight = new THREE.HemisphereLight("#FCFBFA", "#E2E8F0", 0.4);
    scene.add(bounceLight);

    // 3. Floating Architectural Elements
    const objectsGroup = new THREE.Group();
    scene.add(objectsGroup);

    // Material Definitions
    // A. Concrete-like premium matte material
    const concreteMaterial = new THREE.MeshStandardMaterial({
      color: 0xE2E8F0,
      roughness: 0.85,
      metalness: 0.1,
      bumpScale: 0.02,
    });

    // B. Warm Luxury Gold Polished Steel
    const goldMaterial = new THREE.MeshStandardMaterial({
      color: 0xC9A96E,
      roughness: 0.2,
      metalness: 0.85,
    });

    // C. Clean Translucent Glass Architectural Plane
    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xFFFFFF,
      transparent: true,
      opacity: 0.4,
      roughness: 0.1,
      metalness: 0.1,
      transmission: 0.6,
      ior: 1.5,
      thickness: 0.2,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
    });

    // Create custom structural hierarchy
    // Step 1: Base podium
    const baseGeo = new THREE.BoxGeometry(6, 0.15, 6);
    const baseMesh = new THREE.Mesh(baseGeo, concreteMaterial);
    baseMesh.position.y = -1.5;
    baseMesh.receiveShadow = true;
    objectsGroup.add(baseMesh);

    // Step 2: Columns (Floating structural pillars)
    const columns: THREE.Mesh[] = [];
    const columnGeo = new THREE.CylinderGeometry(0.06, 0.06, 3, 16);
    const colPositions = [
      [-1.8, 0, -1.8],
      [1.8, 0, -1.8],
      [-1.8, 0, 1.8],
      [1.8, 0, 1.8],
    ];

    colPositions.forEach(([x, y, z]) => {
      // Alternate materials for columns
      const colMat = Math.random() > 0.5 ? goldMaterial : concreteMaterial;
      const colMesh = new THREE.Mesh(columnGeo, colMat);
      colMesh.position.set(x, y, z);
      colMesh.castShadow = true;
      colMesh.receiveShadow = true;
      objectsGroup.add(colMesh);
      columns.push(colMesh);
    });

    // Step 3: Cantilevered Slabs and Glass Roof Panels
    const slabGeo1 = new THREE.BoxGeometry(4.2, 0.1, 2.5);
    const roofSlab = new THREE.Mesh(slabGeo1, glassMaterial);
    roofSlab.position.set(-0.5, 1.5, 0.2);
    roofSlab.castShadow = true;
    objectsGroup.add(roofSlab);

    const slabGeo2 = new THREE.BoxGeometry(2, 0.08, 4);
    const midSlab = new THREE.Mesh(slabGeo2, concreteMaterial);
    midSlab.position.set(1.2, 0.4, -0.6);
    midSlab.castShadow = true;
    midSlab.receiveShadow = true;
    objectsGroup.add(midSlab);

    // Step 4: Circular design disc (Luxury Gold)
    const discGeo = new THREE.CylinderGeometry(0.8, 0.8, 0.06, 32);
    const goldDisc = new THREE.Mesh(discGeo, goldMaterial);
    goldDisc.position.set(-1.2, 0.8, 1);
    goldDisc.rotation.x = Math.PI / 6;
    goldDisc.rotation.z = Math.PI / 12;
    goldDisc.castShadow = true;
    objectsGroup.add(goldDisc);

    // Step 5: High-design wireframe architectural grid (abstract outline)
    const wireframeBoxGeo = new THREE.BoxGeometry(2.5, 2.5, 2.5);
    const wireframeGeo = new THREE.EdgesGeometry(wireframeBoxGeo);
    const wireframeMat = new THREE.LineBasicMaterial({ color: 0xC9A96E, linewidth: 1 });
    const wireframeMesh = new THREE.LineSegments(wireframeGeo, wireframeMat);
    wireframeMesh.position.set(0, 0, 0);
    objectsGroup.add(wireframeMesh);

    // Align scene slightly to the right on desktop for perfect overlay copy spacing
    if (window.innerWidth > 1024) {
      objectsGroup.position.x = 1.2;
    }

    // 4. Mouse Interactivity / Parallax Setup
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // 5. Animations Loop
    const clock = new THREE.Clock();
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Subtle slow floating movements
      objectsGroup.rotation.y = elapsedTime * 0.03;
      
      // individual subtle movement
      roofSlab.position.y = 1.5 + Math.sin(elapsedTime * 0.8) * 0.06;
      midSlab.position.y = 0.4 + Math.cos(elapsedTime * 0.6) * 0.04;
      goldDisc.rotation.y = elapsedTime * 0.15;
      wireframeMesh.rotation.x = elapsedTime * 0.04;
      wireframeMesh.rotation.y = -elapsedTime * 0.02;

      // Mouse Parallax smooth lerp
      targetX = mouseX * 0.8;
      targetY = mouseY * 0.5;

      // Drift camera slightly based on mouse
      camera.position.x += (4 + targetX - camera.position.x) * 0.05;
      camera.position.y += (3 + targetY - camera.position.y) * 0.05;
      camera.lookAt(objectsGroup.position);

      renderer.render(scene, camera);
    };

    animate();

    // 6. Responsive container resizing
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
        
        // Reposition based on desktop vs mobile
        if (width > 1024) {
          objectsGroup.position.x = 1.2;
        } else {
          objectsGroup.position.x = 0;
        }
      }
    });

    resizeObserver.observe(container);

    // Cleanup
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      
      // Traverse and dispose geometries and materials
      objectsGroup.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          if (Array.isArray(object.material)) {
            object.material.forEach((mat) => mat.dispose());
          } else {
            object.material.dispose();
          }
        } else if (object instanceof THREE.LineSegments) {
          object.geometry.dispose();
          object.material.dispose();
        }
      });

      baseGeo.dispose();
      columnGeo.dispose();
      slabGeo1.dispose();
      slabGeo2.dispose();
      discGeo.dispose();
      wireframeBoxGeo.dispose();
      wireframeGeo.dispose();
      wireframeMat.dispose();
      concreteMaterial.dispose();
      goldMaterial.dispose();
      glassMaterial.dispose();

      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}
