"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [sosTriggered, setSosTriggered] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState<string | null>(null);
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [showLiveStatus, setShowLiveStatus] = useState(false);
  const [systemStats, setSystemStats] = useState({
    activeUsers: 12543,
    activeSOS: 2,
    responseTime: 1.4,
    uptime: 99.8,
  });

  const handleSosClick = () => {
    setSosTriggered(true);
    setTimeout(() => setSosTriggered(false), 3000);
  };

  // Simulate live data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setSystemStats((prev) => ({
        activeUsers: prev.activeUsers + Math.floor(Math.random() * 10) - 5,
        activeSOS: Math.floor(Math.random() * 4),
        responseTime: parseFloat((1.2 + Math.random() * 1).toFixed(1)),
        uptime: parseFloat((99.5 + Math.random() * 0.5).toFixed(1)),
      }));
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      id: "verification",
      title: "User Verification & Data Security",
      subtitle: "Advanced Identity Protection",
      icon: "shield-check",
      color: "bg-blue-500",
      details: [
        "AES-256 Encryption",
        "2FA Protection",
        "AI Monitoring",
        "Fake Account Detection",
      ],
    },
    {
      id: "sos",
      title: "SOS System Functionality",
      subtitle: "24/7 Emergency Response",
      icon: "exclamation-triangle",
      color: "bg-red-500",
      details: [
        "Voice/Motion Activation",
        "Instant Police Alert",
        "GPS Location Sharing",
        "SMS Backup System",
      ],
    },
    {
      id: "response",
      title: "Emergency Response Coordination",
      subtitle: "Rapid Response Network",
      icon: "lightning-bolt",
      color: "bg-yellow-500",
      details: [
        "Police Integration",
        "Trip Data Sharing",
        "2-Min Escalation",
        "Audit Logging",
      ],
    },
    {
      id: "safety",
      title: "Ride & Stay Safety",
      subtitle: "Verified Drivers & Vendors",
      icon: "truck",
      color: "bg-green-500",
      details: [
        "Police Verification",
        "Live Tracking",
        "Family Monitoring",
        "Emergency Insurance",
      ],
    },
    {
      id: "cyber",
      title: "Cyber & App-Level Protection",
      subtitle: "Enterprise Security",
      icon: "lock-closed",
      color: "bg-purple-500",
      details: [
        "Role-based API Access",
        "Security Team Monitoring",
        "Penetration Testing",
        "Threat Detection",
      ],
    },
    {
      id: "transparency",
      title: "User Assurance & Transparency",
      subtitle: "Trust & Communication",
      icon: "clipboard-check",
      color: "bg-indigo-500",
      details: [
        "Safety Center",
        "Clear Communication",
        "Misconduct Reporting",
        "Privacy Controls",
      ],
    },
  ];

  const IconComponent = ({
    name,
    className,
  }: {
    name: string;
    className?: string;
  }) => {
    const icons = {
      "shield-check": (
        <svg
          className={className}
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z'
          />
        </svg>
      ),
      "exclamation-triangle": (
        <svg
          className={className}
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.464 0L4.35 16.5c-.77.833.192 2.5 1.732 2.5z'
          />
        </svg>
      ),
      "lightning-bolt": (
        <svg
          className={className}
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M13 10V3L4 14h7v7l9-11h-7z'
          />
        </svg>
      ),
      truck: (
        <svg
          className={className}
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
          />
        </svg>
      ),
      "lock-closed": (
        <svg
          className={className}
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z'
          />
        </svg>
      ),
      "clipboard-check": (
        <svg
          className={className}
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4'
          />
        </svg>
      ),
      "chart-bar": (
        <svg
          className={className}
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z'
          />
        </svg>
      ),
      search: (
        <svg
          className={className}
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'
          />
        </svg>
      ),
      "user-group": (
        <svg
          className={className}
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z'
          />
        </svg>
      ),
      cog: (
        <svg
          className={className}
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z'
          />
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M15 12a3 3 0 11-6 0 3 3 0 016 0z'
          />
        </svg>
      ),
      phone: (
        <svg
          className={className}
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z'
          />
        </svg>
      ),
      bell: (
        <svg
          className={className}
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9'
          />
        </svg>
      ),
    };

    return (
      icons[name as keyof typeof icons] || <div className={className}></div>
    );
  };

  return (
    <div className='min-h-screen bg-yellow-50 font-sans'>
      {/* Admin Panel Modal */}
      {showAdminPanel && (
        <div className='fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4'>
          <div className='bg-white rounded-none border-4 border-black max-w-5xl w-full max-h-[85vh] overflow-y-auto shadow-[8px_8px_0px_0px_#000]'>
            <div className='bg-black text-white p-6 flex justify-between items-center'>
              <h2 className='text-2xl font-bold'>
                Security Administration Panel
              </h2>
              <button
                onClick={() => setShowAdminPanel(false)}
                className='text-white hover:text-red-400 text-3xl font-bold'
              >
                ×
              </button>
            </div>
            <div className='p-8'>
              <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8'>
                <div className='bg-red-50 p-6 border-4 border-red-500 shadow-[4px_4px_0px_0px_#ef4444]'>
                  <h3 className='font-bold text-red-800 mb-2'>
                    Active SOS Alerts
                  </h3>
                  <p className='text-4xl font-black text-red-600'>
                    {systemStats.activeSOS}
                  </p>
                  <p className='text-sm text-red-600 font-medium'>
                    Immediate attention required
                  </p>
                </div>
                <div className='bg-green-50 p-6 border-4 border-green-500 shadow-[4px_4px_0px_0px_#22c55e]'>
                  <h3 className='font-bold text-green-800 mb-2'>
                    System Uptime
                  </h3>
                  <p className='text-4xl font-black text-green-600'>
                    {systemStats.uptime}%
                  </p>
                  <p className='text-sm text-green-600 font-medium'>
                    Last 30 days
                  </p>
                </div>
                <div className='bg-blue-50 p-6 border-4 border-blue-500 shadow-[4px_4px_0px_0px_#3b82f6]'>
                  <h3 className='font-bold text-blue-800 mb-2'>Active Users</h3>
                  <p className='text-4xl font-black text-blue-600'>
                    {systemStats.activeUsers.toLocaleString()}
                  </p>
                  <p className='text-sm text-blue-600 font-medium'>
                    Currently online
                  </p>
                </div>
                <div className='bg-yellow-50 p-6 border-4 border-yellow-500 shadow-[4px_4px_0px_0px_#eab308]'>
                  <h3 className='font-bold text-yellow-800 mb-2'>
                    Response Time
                  </h3>
                  <p className='text-4xl font-black text-yellow-600'>
                    {systemStats.responseTime}min
                  </p>
                  <p className='text-sm text-yellow-600 font-medium'>
                    Average response
                  </p>
                </div>
              </div>
              <div className='mt-6 grid grid-cols-1 md:grid-cols-2 gap-4'>
                <button className='bg-red-500 text-white px-6 py-4 border-4 border-black font-bold hover:bg-red-600 transition-colors shadow-[4px_4px_0px_0px_#000] hover:shadow-[2px_2px_0px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px] flex items-center gap-3'>
                  <IconComponent name='bell' className='w-5 h-5' />
                  Emergency Broadcast
                </button>
                <button className='bg-blue-500 text-white px-6 py-4 border-4 border-black font-bold hover:bg-blue-600 transition-colors shadow-[4px_4px_0px_0px_#000] hover:shadow-[2px_2px_0px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px] flex items-center gap-3'>
                  <IconComponent name='cog' className='w-5 h-5' />
                  System Maintenance
                </button>
                <button className='bg-green-500 text-white px-6 py-4 border-4 border-black font-bold hover:bg-green-600 transition-colors shadow-[4px_4px_0px_0px_#000] hover:shadow-[2px_2px_0px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px] flex items-center gap-3'>
                  <IconComponent name='user-group' className='w-5 h-5' />
                  User Management
                </button>
                <button className='bg-purple-500 text-white px-6 py-4 border-4 border-black font-bold hover:bg-purple-600 transition-colors shadow-[4px_4px_0px_0px_#000] hover:shadow-[2px_2px_0px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px] flex items-center gap-3'>
                  <IconComponent name='chart-bar' className='w-5 h-5' />
                  Security Logs
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Live Status Modal */}
      {showLiveStatus && (
        <div className='fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4'>
          <div className='bg-white rounded-none border-4 border-black max-w-4xl w-full shadow-[8px_8px_0px_0px_#000]'>
            <div className='bg-black text-white p-6 flex justify-between items-center'>
              <h2 className='text-2xl font-bold'>Live System Status</h2>
              <button
                onClick={() => setShowLiveStatus(false)}
                className='text-white hover:text-red-400 text-3xl font-bold'
              >
                ×
              </button>
            </div>
            <div className='p-8'>
              <div className='space-y-4'>
                <div className='flex items-center justify-between p-4 bg-green-50 border-4 border-green-500 shadow-[4px_4px_0px_0px_#22c55e]'>
                  <div className='flex items-center'>
                    <div className='w-4 h-4 bg-green-500 rounded-full mr-4 animate-pulse'></div>
                    <span className='font-bold text-green-800'>
                      Security System
                    </span>
                  </div>
                  <span className='text-green-600 font-black'>OPERATIONAL</span>
                </div>
                <div className='flex items-center justify-between p-4 bg-green-50 border-4 border-green-500 shadow-[4px_4px_0px_0px_#22c55e]'>
                  <div className='flex items-center'>
                    <div className='w-4 h-4 bg-green-500 rounded-full mr-4 animate-pulse'></div>
                    <span className='font-bold text-green-800'>
                      SOS Network
                    </span>
                  </div>
                  <span className='text-green-600 font-black'>ACTIVE</span>
                </div>
                <div className='flex items-center justify-between p-4 bg-blue-50 border-4 border-blue-500 shadow-[4px_4px_0px_0px_#3b82f6]'>
                  <div className='flex items-center'>
                    <div className='w-4 h-4 bg-blue-500 rounded-full mr-4 animate-pulse'></div>
                    <span className='font-bold text-blue-800'>
                      Response Time
                    </span>
                  </div>
                  <span className='text-blue-600 font-black'>
                    {systemStats.responseTime} MIN
                  </span>
                </div>
                <div className='flex items-center justify-between p-4 bg-yellow-50 border-4 border-yellow-500 shadow-[4px_4px_0px_0px_#eab308]'>
                  <div className='flex items-center'>
                    <div className='w-4 h-4 bg-yellow-500 rounded-full mr-4 animate-pulse'></div>
                    <span className='font-bold text-yellow-800'>
                      Active Alerts
                    </span>
                  </div>
                  <span className='text-yellow-600 font-black'>
                    {systemStats.activeSOS} PENDING
                  </span>
                </div>
              </div>
              <div className='mt-8 p-6 bg-gray-50 border-4 border-gray-300 shadow-[4px_4px_0px_0px_#6b7280]'>
                <h3 className='font-bold text-gray-800 mb-4'>
                  Recent Activity
                </h3>
                <div className='space-y-3 text-sm'>
                  <div className='flex items-center'>
                    <span className='w-2 h-2 bg-green-500 rounded-full mr-3'></span>
                    <span>
                      System health check completed - All systems normal
                    </span>
                  </div>
                  <div className='flex items-center'>
                    <span className='w-2 h-2 bg-blue-500 rounded-full mr-3'></span>
                    <span>Emergency response team briefing completed</span>
                  </div>
                  <div className='flex items-center'>
                    <span className='w-2 h-2 bg-purple-500 rounded-full mr-3'></span>
                    <span>Security protocols updated - Version 2.1.4</span>
                  </div>
                  <div className='flex items-center'>
                    <span className='w-2 h-2 bg-green-500 rounded-full mr-3'></span>
                    <span>Database backup completed successfully</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <header className='bg-black text-white border-b-8 border-yellow-400'>
        <div className='max-w-7xl mx-auto px-6 py-6'>
          <div className='flex justify-between items-center'>
            <div>
              <h1 className='text-4xl font-black tracking-wide text-yellow-400'>
                SOJOURN
              </h1>
              <p className='text-lg font-bold text-white mt-1'>
                Security & SOS Protocol
              </p>
            </div>
            <div className='flex gap-4'>
              <button
                onClick={() => setShowAdminPanel(true)}
                className='bg-red-500 text-white px-6 py-3 border-4 border-yellow-400 font-bold hover:bg-red-600 transition-all shadow-[6px_6px_0px_0px_#fbbf24] hover:shadow-[3px_3px_0px_0px_#fbbf24] hover:translate-x-[3px] hover:translate-y-[3px] flex items-center gap-2'
              >
                <IconComponent name='shield-check' className='w-5 h-5' />
                ADMIN PANEL
              </button>
              <button
                onClick={() => setShowLiveStatus(true)}
                className='bg-blue-500 text-white px-6 py-3 border-4 border-yellow-400 font-bold hover:bg-blue-600 transition-all shadow-[6px_6px_0px_0px_#fbbf24] hover:shadow-[3px_3px_0px_0px_#fbbf24] hover:translate-x-[3px] hover:translate-y-[3px] flex items-center gap-2'
              >
                <IconComponent name='chart-bar' className='w-5 h-5' />
                LIVE STATUS
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className='bg-yellow-400 py-20 border-b-4 border-black'>
        <div className='max-w-7xl mx-auto px-6 text-center'>
          <h2 className='text-5xl font-black text-black mb-6 tracking-wide'>
            ENTERPRISE SECURITY PROTOCOL
          </h2>
          <p className='text-xl font-bold text-black mb-12 max-w-4xl mx-auto leading-relaxed'>
            Advanced protection systems for travelers, vendors, and drivers with
            comprehensive monitoring and instant emergency response capabilities
          </p>

          {/* SOS Button */}
          <div className='mb-16'>
            <button
              onClick={handleSosClick}
              className={`${
                sosTriggered
                  ? "bg-red-600 animate-pulse scale-105"
                  : "bg-red-500 hover:bg-red-600"
              } text-white text-3xl font-black px-12 py-6 border-4 border-black transition-all duration-300 shadow-[8px_8px_0px_0px_#000] hover:shadow-[4px_4px_0px_0px_#000] hover:translate-x-[4px] hover:translate-y-[4px] flex items-center gap-4`}
            >
              <IconComponent
                name={sosTriggered ? "exclamation-triangle" : "bell"}
                className='w-8 h-8'
              />
              {sosTriggered ? "SOS ALERT ACTIVE" : "EMERGENCY SOS"}
              <IconComponent
                name={sosTriggered ? "exclamation-triangle" : "bell"}
                className='w-8 h-8'
              />
            </button>
            {sosTriggered && (
              <div className='mt-6 bg-red-500 text-white p-4 border-4 border-black font-bold shadow-[4px_4px_0px_0px_#000] inline-flex items-center gap-3'>
                <IconComponent name='lightning-bolt' className='w-5 h-5' />
                Alert dispatched to Security Team & Local Authorities
                <IconComponent name='lightning-bolt' className='w-5 h-5' />
              </div>
            )}
          </div>

          {/* Stats */}
          <div className='grid grid-cols-1 md:grid-cols-4 gap-6'>
            <div className='bg-white p-6 border-4 border-black shadow-[4px_4px_0px_0px_#000]'>
              <div className='text-4xl font-black text-blue-600'>24/7</div>
              <div className='text-lg font-bold text-black'>
                Security Monitoring
              </div>
            </div>
            <div className='bg-white p-6 border-4 border-black shadow-[4px_4px_0px_0px_#000]'>
              <div className='text-4xl font-black text-green-600'>
                &lt;{systemStats.responseTime}min
              </div>
              <div className='text-lg font-bold text-black'>Response Time</div>
            </div>
            <div className='bg-white p-6 border-4 border-black shadow-[4px_4px_0px_0px_#000]'>
              <div className='text-4xl font-black text-purple-600'>
                {systemStats.uptime}%
              </div>
              <div className='text-lg font-bold text-black'>System Uptime</div>
            </div>
            <div className='bg-white p-6 border-4 border-black shadow-[4px_4px_0px_0px_#000]'>
              <div className='text-4xl font-black text-red-600'>
                {systemStats.activeUsers.toLocaleString()}
              </div>
              <div className='text-lg font-bold text-black'>
                Protected Users
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className='py-20 bg-white'>
        <div className='max-w-7xl mx-auto px-6'>
          <h3 className='text-4xl font-black text-center mb-16 text-black'>
            COMPREHENSIVE SECURITY FEATURES
          </h3>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
            {features.map((feature, index) => (
              <div
                key={feature.id}
                className='bg-white border-4 border-black p-8 hover:bg-gray-50 transition-all duration-200 cursor-pointer shadow-[6px_6px_0px_0px_#000] hover:shadow-[3px_3px_0px_0px_#000] hover:translate-x-[3px] hover:translate-y-[3px]'
                onClick={() =>
                  setSelectedFeature(
                    feature.id === selectedFeature ? null : feature.id
                  )
                }
              >
                <div
                  className={`${feature.color} w-16 h-16 rounded-lg flex items-center justify-center mb-6 border-4 border-black shadow-[4px_4px_0px_0px_#000]`}
                >
                  <IconComponent
                    name={feature.icon}
                    className='w-8 h-8 text-white'
                  />
                </div>
                <h4 className='text-xl font-black mb-3 text-black'>
                  {feature.title}
                </h4>
                <p className='text-base font-bold text-gray-600 mb-6'>
                  {feature.subtitle}
                </p>

                {selectedFeature === feature.id && (
                  <div className='mt-6 p-4 bg-yellow-50 border-4 border-yellow-400 shadow-[4px_4px_0px_0px_#fbbf24]'>
                    {feature.details.map((detail, idx) => (
                      <div key={idx} className='flex items-center mb-3'>
                        <IconComponent
                          name='shield-check'
                          className='w-4 h-4 text-green-500 mr-3'
                        />
                        <span className='font-medium text-black'>{detail}</span>
                      </div>
                    ))}
                  </div>
                )}

                <button className='w-full bg-black text-white py-3 px-4 font-bold border-4 border-black hover:bg-gray-800 transition-colors mt-6 shadow-[4px_4px_0px_0px_#6b7280] hover:shadow-[2px_2px_0px_0px_#6b7280] hover:translate-x-[2px] hover:translate-y-[2px]'>
                  {selectedFeature === feature.id
                    ? "HIDE DETAILS"
                    : "VIEW DETAILS"}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance Section */}
      <section className='bg-gray-100 py-20 border-t-4 border-black'>
        <div className='max-w-7xl mx-auto px-6'>
          <h3 className='text-4xl font-black text-center mb-16 text-black'>
            COMPLIANCE & STANDARDS
          </h3>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            <div className='bg-white p-8 border-4 border-black shadow-[8px_8px_0px_0px_#000]'>
              <div className='w-16 h-16 bg-blue-500 rounded-lg flex items-center justify-center mb-4 border-4 border-black shadow-[4px_4px_0px_0px_#000]'>
                <IconComponent
                  name='shield-check'
                  className='w-8 h-8 text-white'
                />
              </div>
              <h4 className='text-2xl font-black mb-4 text-black'>
                IT ACT 2000
              </h4>
              <p className='text-base font-medium text-gray-700'>
                Full compliance with Indian cybersecurity regulations and data
                protection laws
              </p>
            </div>
            <div className='bg-white p-8 border-4 border-black shadow-[8px_8px_0px_0px_#000]'>
              <div className='w-16 h-16 bg-green-500 rounded-lg flex items-center justify-center mb-4 border-4 border-black shadow-[4px_4px_0px_0px_#000]'>
                <IconComponent
                  name='lock-closed'
                  className='w-8 h-8 text-white'
                />
              </div>
              <h4 className='text-2xl font-black mb-4 text-black'>GDPR</h4>
              <p className='text-base font-medium text-gray-700'>
                European data protection standards implemented for global user
                privacy
              </p>
            </div>
            <div className='bg-white p-8 border-4 border-black shadow-[8px_8px_0px_0px_#000]'>
              <div className='w-16 h-16 bg-yellow-500 rounded-lg flex items-center justify-center mb-4 border-4 border-black shadow-[4px_4px_0px_0px_#000]'>
                <IconComponent
                  name='clipboard-check'
                  className='w-8 h-8 text-white'
                />
              </div>
              <h4 className='text-2xl font-black mb-4 text-black'>ISO 27001</h4>
              <p className='text-base font-medium text-gray-700'>
                International security management certification for enterprise
                protection
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Action Center */}
      <section className='bg-yellow-400 py-20 border-t-4 border-black'>
        <div className='max-w-7xl mx-auto px-6 text-center'>
          <h3 className='text-4xl font-black mb-16 text-black'>
            SECURITY ACTION CENTER
          </h3>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
            <button className='bg-green-500 text-white p-8 font-bold border-4 border-black hover:bg-green-600 transition-all shadow-[8px_8px_0px_0px_#000] hover:shadow-[4px_4px_0px_0px_#000] hover:translate-x-[4px] hover:translate-y-[4px]'>
              <IconComponent name='chart-bar' className='w-12 h-12 mb-4' />
              <div className='text-lg'>Security Dashboard</div>
            </button>
            <button className='bg-blue-500 text-white p-8 font-bold border-4 border-black hover:bg-blue-600 transition-all shadow-[8px_8px_0px_0px_#000] hover:shadow-[4px_4px_0px_0px_#000] hover:translate-x-[4px] hover:translate-y-[4px]'>
              <IconComponent name='search' className='w-12 h-12 mb-4' />
              <div className='text-lg'>Incident Reports</div>
            </button>
            <button className='bg-purple-500 text-white p-8 font-bold border-4 border-black hover:bg-purple-600 transition-all shadow-[8px_8px_0px_0px_#000] hover:shadow-[4px_4px_0px_0px_#000] hover:translate-x-[4px] hover:translate-y-[4px]'>
              <IconComponent name='user-group' className='w-12 h-12 mb-4' />
              <div className='text-lg'>User Verification</div>
            </button>
            <button className='bg-orange-500 text-white p-8 font-bold border-4 border-black hover:bg-orange-600 transition-all shadow-[8px_8px_0px_0px_#000] hover:shadow-[4px_4px_0px_0px_#000] hover:translate-x-[4px] hover:translate-y-[4px]'>
              <IconComponent name='cog' className='w-12 h-12 mb-4' />
              <div className='text-lg'>System Settings</div>
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className='bg-black text-white py-16 border-t-4 border-yellow-400'>
        <div className='max-w-7xl mx-auto px-6'>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-12'>
            <div>
              <h4 className='text-3xl font-black mb-6 text-yellow-400'>
                SOJOURN SECURITY
              </h4>
              <p className='text-lg font-medium text-gray-300'>
                Enterprise-grade protection for the travel industry with
                comprehensive security protocols and real-time monitoring.
              </p>
              <div className='flex space-x-4 mt-6'>
                <div className='w-12 h-12 bg-red-500 border-4 border-white flex items-center justify-center font-black text-white shadow-[4px_4px_0px_0px_#fff]'>
                  S
                </div>
                <div className='w-12 h-12 bg-blue-500 border-4 border-white flex items-center justify-center font-black text-white shadow-[4px_4px_0px_0px_#fff]'>
                  O
                </div>
                <div className='w-12 h-12 bg-green-500 border-4 border-white flex items-center justify-center font-black text-white shadow-[4px_4px_0px_0px_#fff]'>
                  S
                </div>
              </div>
            </div>
            <div>
              <h4 className='text-2xl font-black mb-6 text-yellow-400'>
                EMERGENCY CONTACTS
              </h4>
              <div className='space-y-4 font-medium text-gray-300'>
                <div className='flex items-center'>
                  <IconComponent
                    name='exclamation-triangle'
                    className='w-5 h-5 text-red-400 mr-3'
                  />
                  <span>SOS Hotline: 1800-SOJOURN</span>
                </div>
                <div className='flex items-center'>
                  <IconComponent
                    name='shield-check'
                    className='w-5 h-5 text-blue-400 mr-3'
                  />
                  <span>Police Integration: Active</span>
                </div>
                <div className='flex items-center'>
                  <IconComponent
                    name='lightning-bolt'
                    className='w-5 h-5 text-green-400 mr-3'
                  />
                  <span>Medical Response: Available</span>
                </div>
                <div className='flex items-center'>
                  <IconComponent
                    name='phone'
                    className='w-5 h-5 text-purple-400 mr-3'
                  />
                  <span>Support: 24/7 Available</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className='text-2xl font-black mb-6 text-yellow-400'>
                SYSTEM STATUS
              </h4>
              <div className='space-y-4 font-medium text-gray-300'>
                <div className='flex items-center'>
                  <span className='w-4 h-4 bg-green-500 rounded-full mr-4 animate-pulse'></span>
                  <span>Security System: ONLINE</span>
                </div>
                <div className='flex items-center'>
                  <span className='w-4 h-4 bg-green-500 rounded-full mr-4 animate-pulse'></span>
                  <span>SOS Network: ACTIVE</span>
                </div>
                <div className='flex items-center'>
                  <span className='w-4 h-4 bg-blue-500 rounded-full mr-4 animate-pulse'></span>
                  <span>Monitoring: 24/7</span>
                </div>
                <div className='flex items-center'>
                  <span className='w-4 h-4 bg-purple-500 rounded-full mr-4 animate-pulse'></span>
                  <span>Uptime: {systemStats.uptime}%</span>
                </div>
              </div>
            </div>
          </div>

          <div className='border-t-4 border-yellow-400 mt-12 pt-8 text-center'>
            <p className='text-xl font-black text-yellow-400'>
              © 2024 SOJOURN • ENTERPRISE SECURITY SOLUTIONS • ZERO COMPROMISE
              POLICY
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
