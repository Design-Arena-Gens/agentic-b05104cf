'use client';

import { useState, useRef, useEffect } from 'react';

export default function Home() {
  const [text, setText] = useState('');
  const [fontSize, setFontSize] = useState(48);
  const [textColor, setTextColor] = useState('#ffffff');
  const [textPosition, setTextPosition] = useState({ x: 50, y: 50 });
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [logoImage, setLogoImage] = useState<string | null>(null);
  const [logoPosition, setLogoPosition] = useState({ x: 50, y: 30 });
  const [logoSize, setLogoSize] = useState(100);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDraggingText, setIsDraggingText] = useState(false);
  const [isDraggingLogo, setIsDraggingLogo] = useState(false);

  const drawCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Background gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, '#1a1a1a');
    gradient.addColorStop(1, '#000000');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Bottle shape
    ctx.fillStyle = '#2a2a2a';
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2 - 60, 150);
    ctx.lineTo(canvas.width / 2 - 40, 100);
    ctx.lineTo(canvas.width / 2 - 30, 50);
    ctx.lineTo(canvas.width / 2 + 30, 50);
    ctx.lineTo(canvas.width / 2 + 40, 100);
    ctx.lineTo(canvas.width / 2 + 60, 150);
    ctx.lineTo(canvas.width / 2 + 70, canvas.height - 100);
    ctx.lineTo(canvas.width / 2 - 70, canvas.height - 100);
    ctx.closePath();
    ctx.fill();

    // Bottle highlights
    ctx.strokeStyle = '#3a3a3a';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Upload image if available
    if (uploadedImage) {
      const img = new Image();
      img.src = uploadedImage;
      img.onload = () => {
        const imgWidth = 140;
        const imgHeight = (img.height / img.width) * imgWidth;
        ctx.drawImage(
          img,
          canvas.width / 2 - imgWidth / 2,
          canvas.height / 2 - imgHeight / 2,
          imgWidth,
          imgHeight
        );

        // Redraw logo and text on top
        if (logoImage) {
          const logoImg = new Image();
          logoImg.src = logoImage;
          logoImg.onload = () => {
            ctx.drawImage(logoImg, logoPosition.x, logoPosition.y, logoSize, logoSize);
          };
        }

        if (text) {
          ctx.font = `bold ${fontSize}px Arial`;
          ctx.fillStyle = textColor;
          ctx.textAlign = 'center';
          ctx.strokeStyle = '#000000';
          ctx.lineWidth = 3;
          ctx.strokeText(text, textPosition.x, textPosition.y);
          ctx.fillText(text, textPosition.x, textPosition.y);
        }
      };
    }

    // Logo
    if (logoImage) {
      const logoImg = new Image();
      logoImg.src = logoImage;
      logoImg.onload = () => {
        ctx.drawImage(logoImg, logoPosition.x, logoPosition.y, logoSize, logoSize);
      };
    }

    // Text
    if (text) {
      ctx.font = `bold ${fontSize}px Arial`;
      ctx.fillStyle = textColor;
      ctx.textAlign = 'center';
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 3;
      ctx.strokeText(text, textPosition.x, textPosition.y);
      ctx.fillText(text, textPosition.x, textPosition.y);
    }

    // BLACK FRIDAY text
    ctx.font = 'bold 36px Arial';
    ctx.fillStyle = '#ff0000';
    ctx.textAlign = 'center';
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 4;
    ctx.strokeText('BLACK FRIDAY', canvas.width / 2, 40);
    ctx.fillText('BLACK FRIDAY', canvas.width / 2, 40);

    ctx.font = 'bold 28px Arial';
    ctx.fillStyle = '#ffff00';
    ctx.strokeText('28 NËNTORI', canvas.width / 2, 75);
    ctx.fillText('28 NËNTORI', canvas.width / 2, 75);
  };

  useEffect(() => {
    drawCanvas();
  }, [text, fontSize, textColor, textPosition, uploadedImage, logoImage, logoPosition, logoSize]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setLogoImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCanvasMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Check if clicking on logo
    if (
      logoImage &&
      x >= logoPosition.x &&
      x <= logoPosition.x + logoSize &&
      y >= logoPosition.y &&
      y <= logoPosition.y + logoSize
    ) {
      setIsDraggingLogo(true);
    } else {
      setIsDraggingText(true);
    }
  };

  const handleCanvasMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (isDraggingText) {
      setTextPosition({ x, y });
    } else if (isDraggingLogo) {
      setLogoPosition({ x: x - logoSize / 2, y: y - logoSize / 2 });
    }
  };

  const handleCanvasMouseUp = () => {
    setIsDraggingText(false);
    setIsDraggingLogo(false);
  };

  const downloadImage = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const link = document.createElement('a');
    link.download = 'personalized-bottle.png';
    link.href = canvas.toDataURL();
    link.click();
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-2 text-red-500">
          BLACK FRIDAY - 28 NËNTORI
        </h1>
        <p className="text-xl text-center mb-8 text-yellow-400">
          Personalizoni shishet me logo, foto, shkrime sipas dëshirës
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <canvas
              ref={canvasRef}
              width={600}
              height={800}
              className="border-4 border-yellow-500 rounded-lg w-full cursor-move shadow-2xl"
              onMouseDown={handleCanvasMouseDown}
              onMouseMove={handleCanvasMouseMove}
              onMouseUp={handleCanvasMouseUp}
              onMouseLeave={handleCanvasMouseUp}
            />
            <button
              onClick={downloadImage}
              className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
            >
              💾 Shkarko Imazhin
            </button>
          </div>

          <div className="space-y-6">
            <div className="bg-gray-800 p-6 rounded-lg shadow-xl">
              <h2 className="text-2xl font-bold mb-4 text-yellow-400">Shkruaj Tekstin</h2>
              <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Shkruani tekstin tuaj..."
                className="w-full p-3 bg-gray-700 border-2 border-gray-600 rounded-lg text-white mb-4 focus:border-yellow-500 focus:outline-none"
              />

              <label className="block mb-2 font-semibold">Madhësia e Shkrimit: {fontSize}px</label>
              <input
                type="range"
                min="20"
                max="100"
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                className="w-full mb-4"
              />

              <label className="block mb-2 font-semibold">Ngjyra e Tekstit:</label>
              <input
                type="color"
                value={textColor}
                onChange={(e) => setTextColor(e.target.value)}
                className="w-full h-12 rounded cursor-pointer"
              />
            </div>

            <div className="bg-gray-800 p-6 rounded-lg shadow-xl">
              <h2 className="text-2xl font-bold mb-4 text-yellow-400">Ngarko Logo</h2>
              <input
                type="file"
                accept="image/*"
                onChange={handleLogoUpload}
                className="w-full p-3 bg-gray-700 border-2 border-gray-600 rounded-lg text-white mb-4 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-yellow-500 file:text-black file:cursor-pointer"
              />

              {logoImage && (
                <>
                  <label className="block mb-2 font-semibold">Madhësia e Logos: {logoSize}px</label>
                  <input
                    type="range"
                    min="50"
                    max="200"
                    value={logoSize}
                    onChange={(e) => setLogoSize(Number(e.target.value))}
                    className="w-full"
                  />
                </>
              )}
            </div>

            <div className="bg-gray-800 p-6 rounded-lg shadow-xl">
              <h2 className="text-2xl font-bold mb-4 text-yellow-400">Ngarko Foto</h2>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="w-full p-3 bg-gray-700 border-2 border-gray-600 rounded-lg text-white file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-yellow-500 file:text-black file:cursor-pointer"
              />
            </div>

            <div className="bg-gray-800 p-6 rounded-lg shadow-xl">
              <h3 className="text-lg font-semibold mb-2">💡 Udhëzime:</h3>
              <ul className="list-disc list-inside space-y-1 text-gray-300">
                <li>Shkruani tekstin tuaj në kutinë e mësipërme</li>
                <li>Zgjidhni madhësinë dhe ngjyrën e tekstit</li>
                <li>Ngarkoni logo-n tuaj (opsionale)</li>
                <li>Ngarkoni një foto për shishen (opsionale)</li>
                <li>Klikoni dhe tërhiqni tekstin ose logo-n për ta lëvizur</li>
                <li>Shtyp "Shkarko Imazhin" për ta ruajtur</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
