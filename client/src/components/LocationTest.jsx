import React, { useState } from 'react';
import { MapPin, X, AlertCircle, CheckCircle } from 'lucide-react';

const LocationTest = ({ onClose }) => {
  const [logs, setLogs] = useState([]);
  const [location, setLocation] = useState(null);
  const [testing, setTesting] = useState(false);

  const addLog = (message, type = 'info') => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs((prev) => [...prev, { message, type, timestamp }]);
    console.log(`[${timestamp}] ${type.toUpperCase()}: ${message}`);
  };

  const testGeolocation = () => {
    setLogs([]);
    setLocation(null);
    setTesting(true);

    addLog('🔍 Starting geolocation test...', 'info');

    if (!navigator.geolocation) {
      addLog('❌ Geolocation not supported', 'error');
      setTesting(false);
      return;
    }

    addLog('✅ Geolocation API supported', 'success');
    addLog(
      `Browser: ${navigator.userAgent.split(' ').slice(-2).join(' ')}`,
      'info'
    );
    addLog(`Protocol: ${window.location.protocol}`, 'info');

    // Test 1: Low accuracy (faster)
    addLog('📡 Test 1: Low accuracy mode (30s timeout)...', 'info');

    const options1 = {
      enableHighAccuracy: false,
      timeout: 30000,
      maximumAge: 300000,
    };

    navigator.geolocation.getCurrentPosition(
      (position) => {
        addLog('✅ SUCCESS! Location obtained', 'success');
        addLog(`📍 Lat: ${position.coords.latitude.toFixed(6)}`, 'success');
        addLog(`📍 Lng: ${position.coords.longitude.toFixed(6)}`, 'success');
        addLog(
          `🎯 Accuracy: ${position.coords.accuracy.toFixed(0)}m`,
          'success'
        );

        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          accuracy: position.coords.accuracy,
        });
        setTesting(false);
      },
      (error) => {
        addLog(`❌ Test 1 failed: ${error.message}`, 'error');
        addLog(`Error code: ${error.code}`, 'error');

        // Test 2: High accuracy
        addLog('📡 Test 2: High accuracy mode (30s timeout)...', 'info');

        const options2 = {
          enableHighAccuracy: true,
          timeout: 30000,
          maximumAge: 60000,
        };

        navigator.geolocation.getCurrentPosition(
          (position) => {
            addLog('✅ SUCCESS! Location obtained', 'success');
            addLog(`📍 Lat: ${position.coords.latitude.toFixed(6)}`, 'success');
            addLog(
              `📍 Lng: ${position.coords.longitude.toFixed(6)}`,
              'success'
            );
            addLog(
              `🎯 Accuracy: ${position.coords.accuracy.toFixed(0)}m`,
              'success'
            );

            setLocation({
              lat: position.coords.latitude,
              lng: position.coords.longitude,
              accuracy: position.coords.accuracy,
            });
            setTesting(false);
          },
          (error2) => {
            addLog(`❌ Test 2 failed: ${error2.message}`, 'error');
            addLog(`Error code: ${error2.code}`, 'error');

            addLog('', 'info');
            addLog('💡 Troubleshooting tips:', 'info');
            addLog('1. Install geoclue: sudo apt install geoclue-2.0', 'info');
            addLog('2. Enable location in system settings', 'info');
            addLog('3. Grant browser permission', 'info');
            addLog('4. Ensure HTTPS is enabled', 'info');
            addLog('5. Try Chrome/Chromium browser', 'info');

            setTesting(false);
          },
          options2
        );
      },
      options1
    );
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            <h2 className="text-lg font-semibold">Location Test Tool</h2>
          </div>
          <button
            onClick={onClose}
            className="hover:bg-white hover:bg-opacity-20 rounded-full p-1 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4">
          {/* Test Button */}
          <button
            onClick={testGeolocation}
            disabled={testing}
            className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition disabled:opacity-50 disabled:cursor-not-allowed mb-4 flex items-center justify-center gap-2"
          >
            {testing ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                Testing...
              </>
            ) : (
              <>
                <MapPin className="w-4 h-4" />
                Start Location Test
              </>
            )}
          </button>

          {/* Location Result */}
          {location && (
            <div className="mb-4 p-4 bg-green-50 border-2 border-green-200 rounded-lg">
              <div className="flex items-start gap-2 mb-2">
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                <div className="flex-1">
                  <h3 className="font-semibold text-green-800 mb-1">
                    Location Found!
                  </h3>
                  <p className="text-sm text-green-700">
                    <strong>Latitude:</strong> {location.lat.toFixed(6)}
                    <br />
                    <strong>Longitude:</strong> {location.lng.toFixed(6)}
                    <br />
                    <strong>Accuracy:</strong> ±{location.accuracy.toFixed(0)}{' '}
                    meters
                  </p>
                  <a
                    href={`https://www.google.com/maps?q=${location.lat},${location.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline text-sm mt-2 inline-block"
                  >
                    📍 View on Google Maps →
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* Logs */}
          <div className="bg-gray-900 rounded-lg p-4 min-h-[300px] max-h-[400px] overflow-y-auto font-mono text-xs">
            {logs.length === 0 ? (
              <p className="text-gray-400">
                Click "Start Location Test" to begin testing...
              </p>
            ) : (
              logs.map((log, index) => (
                <div
                  key={index}
                  className={`mb-1 ${
                    log.type === 'error'
                      ? 'text-red-400'
                      : log.type === 'success'
                        ? 'text-green-400'
                        : 'text-gray-300'
                  }`}
                >
                  <span className="text-gray-500">[{log.timestamp}]</span>{' '}
                  {log.message}
                </div>
              ))
            )}
          </div>

          {/* System Info */}
          <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
            <h3 className="text-sm font-semibold text-blue-800 mb-2 flex items-center gap-1">
              <AlertCircle className="w-4 h-4" />
              System Info
            </h3>
            <div className="text-xs text-blue-700 space-y-1">
              <p>
                <strong>Protocol:</strong> {window.location.protocol}
              </p>
              <p>
                <strong>Platform:</strong> {navigator.platform}
              </p>
              <p>
                <strong>Online:</strong> {navigator.onLine ? '✅ Yes' : '❌ No'}
              </p>
              <p>
                <strong>Geolocation:</strong>{' '}
                {navigator.geolocation ? '✅ Supported' : '❌ Not supported'}
              </p>
            </div>
          </div>

          {/* Linux Help */}
          <div className="mt-4 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
            <h3 className="text-sm font-semibold text-yellow-800 mb-2">
              🐧 Linux Troubleshooting
            </h3>
            <ul className="text-xs text-yellow-700 space-y-1 list-disc list-inside">
              <li>
                Install:{' '}
                <code className="bg-yellow-100 px-1 rounded font-mono">
                  sudo apt install geoclue-2.0
                </code>
              </li>
              <li>Enable location in GNOME/KDE settings</li>
              <li>Grant browser permission when prompted</li>
              <li>Use localhost or HTTPS (required)</li>
              <li>Try Chromium if Firefox fails</li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t p-4 bg-gray-50 flex justify-end gap-2">
          <button
            onClick={() => setLogs([])}
            className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg text-sm font-medium transition"
          >
            Clear Logs
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default LocationTest;
