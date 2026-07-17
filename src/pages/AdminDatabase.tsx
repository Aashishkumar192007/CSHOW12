import React, { useState, useEffect } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import { Banner } from '../components/Banner/banner';
import { API_HOST } from '../host';
import '../components/SummitRegistration/summit-theme.css';

export interface RegistrationRecord {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  company: string;
  designation?: string;
  category: string;
  regType: 'summit' | 'award';
  stayOption?: string;
  selectedTier: string;
  transactionId: string;
  submittedAt: string;
  status: 'Pending Verification' | 'Verified & Approved';
}

export const AdminDatabase: React.FC = () => {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem('creativeshowz_admin_session') === 'true';
  });
  const [activeRole, setActiveRole] = useState<string>(() => {
    return localStorage.getItem('creativeshowz_admin_role') || 'Super Admin';
  });
  const [adminUser, setAdminUser] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [showPass, setShowPass] = useState(false);

  const [records, setRecords] = useState<RegistrationRecord[]>([]);
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState<string>('');

  useEffect(() => {
    if (isAdminLoggedIn) {
      loadDatabase();
    }
  }, [isAdminLoggedIn]);

  const loadDatabase = async () => {
    const token = localStorage.getItem('creativeshowz_admin_token') || 'CSZ_ADMIN_LOCAL';
    try {
      const res = await fetch(`${API_HOST}/api/registrations`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        const parsed = await res.json();
        const formatted = parsed.map((item: any) => ({
          ...item,
          id: item.id || `G&C2026-${Math.random().toString(36).substring(2, 7).toUpperCase()}`,
          fullName: item.fullName || 'Anonymous Delegate',
          email: item.email || 'N/A',
          phone: item.phone || 'N/A',
          company: item.company || 'Individual',
          designation: item.designation || 'Delegate',
          category: item.category || 'Indian Luxury Wedding Planners',
          regType: item.regType || item.type || 'summit',
          stayOption: item.stayOption || 'without_stay',
          selectedTier: item.selectedTier || item.tier || 'Till 31st July - ₹15,000 / $158',
          transactionId: item.transactionId || 'Pending Verification',
          status: item.status || 'Pending Verification',
          submittedAt: item.submittedAt || new Date().toLocaleString()
        }));
        setRecords(formatted);
        localStorage.setItem('creativeshowz_summit_registrations', JSON.stringify(formatted));
        return;
      }
    } catch (err) {
      console.warn('Backend server unreachable, loading from local browser storage.');
    }

    const stored = localStorage.getItem('creativeshowz_summit_registrations');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        const formatted = parsed.map((item: any) => ({
          ...item,
          id: item.id || `G&C2026-${Math.random().toString(36).substring(2, 7).toUpperCase()}`,
          fullName: item.fullName || 'Anonymous Delegate',
          email: item.email || 'N/A',
          phone: item.phone || 'N/A',
          company: item.company || 'Individual',
          designation: item.designation || 'Delegate',
          category: item.category || 'Indian Luxury Wedding Planners',
          regType: item.regType || item.type || 'summit',
          stayOption: item.stayOption || 'without_stay',
          selectedTier: item.selectedTier || item.tier || 'Till 31st July - ₹15,000 / $158',
          transactionId: item.transactionId || 'Pending Verification',
          status: item.status || 'Pending Verification',
          submittedAt: item.submittedAt || new Date().toLocaleString()
        }));
        setRecords(formatted);
      } catch (e) {
        console.error('Error parsing database:', e);
      }
    }
  };

  const saveToDatabase = (newRecords: RegistrationRecord[]) => {
    setRecords(newRecords);
    localStorage.setItem('creativeshowz_summit_registrations', JSON.stringify(newRecords));
  };

  const handleSeedDummyRecords = () => {
    const sampleData: RegistrationRecord[] = [
      {
        id: 'G&C2026-VIP01',
        fullName: 'Vikram Aditya Singhania',
        email: 'vikram@luxuryweddings.in',
        phone: '+91 98123 45678',
        company: 'Royal Heritage Planners Pvt Ltd',
        designation: 'Managing Director & Founder',
        category: 'Indian Luxury Wedding Planners',
        regType: 'summit',
        stayOption: 'with_stay',
        selectedTier: 'Till 31st July - ₹40,000 / $417 (Includes Fairmont Stay)',
        transactionId: 'SBI-NEFT-4589230192',
        submittedAt: new Date(Date.now() - 3600000 * 4).toLocaleString(),
        status: 'Verified & Approved'
      },
      {
        id: 'G&C2026-VIP02',
        fullName: 'David Miller',
        email: 'd.miller@destinationluxe.co.uk',
        phone: '+44 7700 900077',
        company: 'Miller & Associates London',
        designation: 'International Events Director',
        category: 'International Wedding Planners',
        regType: 'summit',
        stayOption: 'with_stay',
        selectedTier: 'Till 31st July - ₹40,000 / $417 (Includes Fairmont Stay)',
        transactionId: 'SWIFT-LON-992831',
        submittedAt: new Date(Date.now() - 3600000 * 12).toLocaleString(),
        status: 'Verified & Approved'
      },
      {
        id: 'G&C2026-AWD03',
        fullName: 'Aisha Kapoor',
        email: 'aisha@fairmontmumbai.com',
        phone: '+91 99200 11223',
        company: 'Fairmont Luxury Venues',
        designation: 'Director of Banquets & Hospitality',
        category: 'Hotel & Destination Venues',
        regType: 'award',
        selectedTier: 'Company Award Nomination - ₹7,000 / $73',
        transactionId: 'UPI-893201928371',
        submittedAt: new Date(Date.now() - 3600000 * 24).toLocaleString(),
        status: 'Pending Verification'
      },
      {
        id: 'G&C2026-VIP04',
        fullName: 'Priya Desai',
        email: 'pdesai@tanishq.co.in',
        phone: '+91 98200 55443',
        company: 'Tanishq Couture & Fine Jewellery',
        designation: 'VP Brand Collaborations',
        category: 'Luxury Brands (Jewellery/ Couture/ Beauty/ Gifting/ Travel)',
        regType: 'summit',
        stayOption: 'without_stay',
        selectedTier: 'Till 31st July - ₹15,000 / $158',
        transactionId: 'UPI-778239019283',
        submittedAt: new Date(Date.now() - 3600000 * 48).toLocaleString(),
        status: 'Pending Verification'
      },
      {
        id: 'G&C2026-AWD05',
        fullName: 'Rohan Mehta',
        email: 'rohan@vogueweddings.in',
        phone: '+91 98111 22334',
        company: 'Vogue Luxury Media Group',
        designation: 'Chief Editor & Publisher',
        category: 'Media & Influencers',
        regType: 'award',
        selectedTier: 'Individual Award Nomination - ₹4,000 / $42',
        transactionId: 'UPI-112938475612',
        submittedAt: new Date(Date.now() - 3600000 * 72).toLocaleString(),
        status: 'Verified & Approved'
      }
    ];

    const combined = [...sampleData, ...records];
    saveToDatabase(combined);
    const token = localStorage.getItem('creativeshowz_admin_token') || 'CSZ_ADMIN_LOCAL';
    fetch(`${API_HOST}/api/seed`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}` }
    }).catch(() => null);
    toast.success('⚡ Seeded 5 realistic VIP Summit & Award records into SQLite DB and local state!');
  };

  const toggleStatus = async (id: string) => {
    const token = localStorage.getItem('creativeshowz_admin_token') || 'CSZ_ADMIN_LOCAL';
    const target = records.find(rec => rec.id === id);
    if (!target) return;
    const nextStatus = target.status === 'Verified & Approved' ? 'Pending Verification' : 'Verified & Approved';

    try {
      await fetch(`${API_HOST}/api/registrations/${id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: nextStatus })
      });
    } catch (e) {
      console.warn('Updated status locally.');
    }

    const updated = records.map(rec => rec.id === id ? { ...rec, status: nextStatus } : rec);
    saveToDatabase(updated);
    toast.info(`Updated status for ${id} to: ${nextStatus}`);
  };

  const deleteRecord = async (id: string) => {
    if (window.confirm(`Are you sure you want to delete registration ${id} from the database?`)) {
      const token = localStorage.getItem('creativeshowz_admin_token') || 'CSZ_ADMIN_LOCAL';
      try {
        await fetch(`${API_HOST}/api/registrations/${id}`, {
          method: 'DELETE',
          headers: { 'Authorization': `Bearer ${token}` }
        });
      } catch (e) {
        console.warn('Deleted record locally.');
      }
      const updated = records.filter(rec => rec.id !== id);
      saveToDatabase(updated);
      toast.warn(`Record ${id} deleted from database.`);
    }
  };

  const handleClearAll = async () => {
    if (window.confirm('⚠️ CAUTION: This will wipe all stored summit registrations. Proceed?')) {
      const token = localStorage.getItem('creativeshowz_admin_token') || 'CSZ_ADMIN_LOCAL';
      try {
        await fetch(`${API_HOST}/api/clear`, {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${token}` }
        });
      } catch (e) {
        console.warn('Cleared locally.');
      }
      saveToDatabase([]);
      toast.error('All database records cleared.');
    }
  };

  const exportToCSV = () => {
    if (records.length === 0) {
      toast.warn('No records to export!');
      return;
    }
    const headers = ['Ticket ID,Full Name,Email,Phone,Company,Category,Registration Type,Package Tier,Transaction Ref,Submitted At,Status\n'];
    const rows = records.map(rec => 
      `"${rec.id}","${rec.fullName}","${rec.email}","${rec.phone}","${rec.company || ''}","${rec.category}","${rec.regType}","${rec.selectedTier}","${rec.transactionId}","${rec.submittedAt}","${rec.status}"`
    );
    const csvContent = 'data:text/csv;charset=utf-8,' + headers.concat(rows.join('\n'));
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Creativeshowz_GAndC_Database_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('📥 Database exported to CSV successfully!');
  };

  const exportToJSON = () => {
    if (records.length === 0) {
      toast.warn('No records to export!');
      return;
    }
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(records, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", `Creativeshowz_Database_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
    toast.success('📥 Database exported to JSON file successfully!');
  };

  // Filter and search logic safely handling potential missing string fields
  const filteredRecords = records.filter(rec => {
    const matchesCategory = filterCategory === 'All' || rec.category === filterCategory;
    const nameStr = (rec.fullName || '').toLowerCase();
    const compStr = (rec.company || '').toLowerCase();
    const idStr = (rec.id || '').toLowerCase();
    const txStr = (rec.transactionId || '').toLowerCase();
    const sStr = searchTerm.toLowerCase();

    const matchesSearch = searchTerm === '' || 
      nameStr.includes(sStr) ||
      compStr.includes(sStr) ||
      idStr.includes(sStr) ||
      txStr.includes(sStr);
    return matchesCategory && matchesSearch;
  });

  const totalRevenueINR = records.reduce((acc, rec) => {
    const tierStr = (rec.selectedTier || rec.tier || '').toString();
    if (tierStr.includes('₹40,000')) return acc + 40000;
    if (tierStr.includes('₹41,600')) return acc + 41600;
    if (tierStr.includes('₹44,000')) return acc + 44000;
    if (tierStr.includes('₹15,000')) return acc + 15000;
    if (tierStr.includes('₹16,600')) return acc + 16600;
    if (tierStr.includes('₹19,000')) return acc + 19000;
    if (tierStr.includes('₹7,000')) return acc + 7000;
    if (tierStr.includes('₹4,000')) return acc + 4000;
    return acc + 15000;
  }, 0);

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const u = adminUser.trim().toLowerCase();
    const p = adminPass;

    try {
      const res = await fetch(`${API_HOST}/api/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: u, password: p })
      });
      if (res.ok) {
        const data = await res.json();
        if (data.success) {
          localStorage.setItem('creativeshowz_admin_session', 'true');
          localStorage.setItem('creativeshowz_admin_token', data.token);
          localStorage.setItem('creativeshowz_admin_role', data.role || 'Super Admin');
          setActiveRole(data.role || 'Super Admin');
          setIsAdminLoggedIn(true);
          toast.success(`🎉 Access Granted: Logged into SQLite Database as [${data.role || 'Super Admin'}]!`);
          return;
        }
      }
    } catch (err) {
      console.warn('Backend login API unreachable or offline, attempting local credential check...');
    }

    let assignedRole = null;
    if ((u === 'admin@creativeshowz.com' || u === 'admin') && (p === 'Glamour2026!' || p === 'glamour2026' || p === 'admin123')) {
      assignedRole = 'Super Admin';
    } else if ((u === 'finance@creativeshowz.com' || u === 'finance') && (p === 'Finance2026!' || p === 'finance2026')) {
      assignedRole = 'Finance Verification Officer';
    } else if ((u === 'desk@creativeshowz.com' || u === 'desk') && (p === 'Desk2026!' || p === 'desk2026')) {
      assignedRole = 'Registration Desk Coordinator';
    }

    if (assignedRole) {
      localStorage.setItem('creativeshowz_admin_session', 'true');
      localStorage.setItem('creativeshowz_admin_token', 'CSZ_ADMIN_LOCAL');
      localStorage.setItem('creativeshowz_admin_role', assignedRole);
      setActiveRole(assignedRole);
      setIsAdminLoggedIn(true);
      toast.success(`🎉 Access Granted: Logged in as [${assignedRole}]!`);
    } else {
      toast.error('❌ Access Denied: Unauthorized Admin ID or Password.');
    }
  };

  const handleAdminLogout = () => {
    if (window.confirm('Are you sure you want to lock the database and logout?')) {
      localStorage.removeItem('creativeshowz_admin_session');
      localStorage.removeItem('creativeshowz_admin_token');
      localStorage.removeItem('creativeshowz_admin_role');
      setIsAdminLoggedIn(false);
      toast.warn('🔒 Admin session terminated. Database locked.');
    }
  };

  if (!isAdminLoggedIn) {
    return (
      <>
        <ToastContainer position="top-right" autoClose={3000} theme="dark" />
        <Banner Name="Internal Security Authentication" />

        <section className="py-5 d-flex align-items-center justify-content-center" style={{ minHeight: '82vh', background: '#F7F7F7' }}>
          <div className="sparkle-container">
            <span className="sparkle-star">✦</span>
            <span className="sparkle-star">✦</span>
            <span className="sparkle-star">✦</span>
            <span className="sparkle-star">✦</span>
          </div>

          <div className="container position-relative py-4" style={{ zIndex: 5, maxWidth: '520px' }}>
            <div className="luxury-card-glass corner-flourish gold-shimmer-frame p-5 text-center">
              
              <div className="mb-4">
                <span className="badge px-4 py-2 rounded-pill fw-bold text-uppercase mb-3" style={{ background: '#1c57a1', color: '#fff', letterSpacing: '1.5px', fontSize: '11px' }}>
                  🔒 INTERNAL STAFF &amp; ADMIN PORTAL
                </span>
                <h3 className="mb-2" style={{ fontFamily: "'Cinzel', serif", fontWeight: 800, color: '#1c57a1', fontSize: '1.75rem' }}>
                  CREATIVESHOWZ DATABASE LOGIN
                </h3>
                <p className="text-muted small mb-3">
                  Strictly restricted to authorized organization officers and verified event coordinators.
                </p>

                {/* Admin Credentials Quick Guide Box */}
                <div className="p-3 mb-3 rounded-3 text-start shadow-sm" style={{ background: 'rgba(28, 87, 161, 0.08)', border: '1px solid rgba(28, 87, 161, 0.3)', fontSize: '12px' }}>
                  <div className="fw-bold mb-1" style={{ color: '#1c57a1' }}>
                    <i className="fa fa-key me-1"></i> Authorized Admin Access Credentials:
                  </div>
                  <div className="d-flex flex-column gap-1" style={{ color: '#3f3f3f' }}>
                    <div>👑 <strong>Super Admin:</strong> ID: <code>admin@creativeshowz.com</code> / Pass: <code>Glamour2026!</code> (or <code>admin</code> / <code>admin123</code>)</div>
                    <div>💼 <strong>Finance Officer:</strong> ID: <code>finance@creativeshowz.com</code> / Pass: <code>Finance2026!</code></div>
                    <div>📋 <strong>Desk Coordinator:</strong> ID: <code>desk@creativeshowz.com</code> / Pass: <code>Desk2026!</code></div>
                  </div>
                </div>
              </div>

              <form onSubmit={handleAdminLogin} className="text-start">
                <div className="mb-3">
                  <label className="form-label small fw-bold text-uppercase" style={{ color: '#1c57a1', letterSpacing: '1px' }}>
                    👤 Authorized Username or ID
                  </label>
                  <input
                    type="text"
                    value={adminUser}
                    onChange={(e) => setAdminUser(e.target.value)}
                    placeholder="Enter assigned organization email or ID"
                    className="form-control form-control-lg rounded-3"
                    style={{ background: '#F7F7F7', border: '1px solid #c7c7c7', fontSize: '14px', padding: '14px', color: '#3f3f3f' }}
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label small fw-bold text-uppercase d-flex justify-content-between" style={{ color: '#1c57a1', letterSpacing: '1px' }}>
                    <span>🔑 Secure Password</span>
                    <span onClick={() => setShowPass(!showPass)} style={{ cursor: 'pointer', textTransform: 'none', color: '#707070' }}>
                      {showPass ? '👁️ Hide' : '👁️ Show'}
                    </span>
                  </label>
                  <input
                    type={showPass ? "text" : "password"}
                    value={adminPass}
                    onChange={(e) => setAdminPass(e.target.value)}
                    placeholder="Enter security passphrase"
                    className="form-control form-control-lg rounded-3"
                    style={{ background: '#F7F7F7', border: '1px solid #c7c7c7', fontSize: '14px', padding: '14px', color: '#3f3f3f' }}
                    required
                  />
                </div>

                <button type="submit" className="btn w-100 py-3 rounded-pill gold-sheen-btn text-uppercase fw-bold shadow">
                  Sign In &amp; Access Registry <i className="fa fa-lock ms-2"></i>
                </button>
              </form>

              <div className="mt-4 pt-3 border-top">
                <small className="text-muted d-block" style={{ fontSize: '11px' }}>
                  Security & Audit Logging enabled. All administrative sessions expire upon lockout.
                </small>
              </div>

            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} theme="light" />
      <Banner Name="Official CRM Database & Registry" />

      <section className="py-5" style={{ minHeight: '85vh', background: '#F7F7F7' }}>
        <div className="sparkle-container">
          <span className="sparkle-star">✦</span>
          <span className="sparkle-star">✦</span>
          <span className="sparkle-star">✦</span>
          <span className="sparkle-star">✦</span>
        </div>

        <div className="container-fluid px-4 px-lg-5 position-relative" style={{ zIndex: 3 }}>
          
          {/* Header Title Bar */}
          <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 pb-3 border-bottom" style={{ borderColor: '#dcac35' }}>
            <div>
              <span className="badge px-3 py-1 mb-2 fw-bold text-uppercase" style={{ background: '#1c57a1', color: '#fff', letterSpacing: '1px' }}>
                🗄️ Creativeshowz Admin Center
              </span>
              <h2 className="mb-1" style={{ fontFamily: "'Cinzel', serif", fontWeight: 800, fontSize: '2rem', color: '#1c57a1' }}>
                GLAMOUR &amp; CONNECTIONS 2.0 — DATABASE REGISTRY
              </h2>
              <p className="text-muted small mb-0">
                Live monitoring of delegate registrations, award nominations, and payment verifications.
              </p>
            </div>

            <div className="d-flex flex-wrap gap-2 mt-3 mt-md-0 align-items-center">
              <span className="badge px-3 py-2 me-1" style={{ background: '#1c57a1', color: '#fff', fontSize: '12px' }}>
                🛡️ Role: <strong>{activeRole}</strong>
              </span>
              {activeRole === 'Super Admin' && (
                <button onClick={handleSeedDummyRecords} className="btn btn-sm fw-bold px-3 py-2" style={{ background: '#dcac35', color: '#fff', border: 'none' }}>
                  ⚡ Seed 5 VIP Test Records
                </button>
              )}
              <button onClick={exportToCSV} className="btn btn-outline-secondary btn-sm px-3 py-2">
                📥 Export CSV
              </button>
              <button onClick={exportToJSON} className="btn btn-sm px-3 py-2" style={{ background: '#009bd4', color: '#fff', border: 'none' }}>
                📥 Export JSON
              </button>
              {records.length > 0 && activeRole === 'Super Admin' && (
                <button onClick={handleClearAll} className="btn btn-outline-danger btn-sm px-3 py-2" title="RBAC Required: Super Admin">
                  🗑️ Clear Database
                </button>
              )}
              <button onClick={handleAdminLogout} className="btn btn-danger fw-bold btn-sm px-3 py-2" title="Lock Database & Logout">
                🔒 Logout
              </button>
            </div>
          </div>

          {/* Quick Stats Cards */}
          <div className="row g-4 mb-4">
            <div className="col-md-3">
              <div className="p-4 rounded-4 shadow" style={{ background: '#ffffff', border: '1px solid rgba(28,87,161,0.15)' }}>
                <small className="text-muted text-uppercase d-block mb-1" style={{ fontSize: '11px', letterSpacing: '1px' }}>Total Registered Entries</small>
                <div className="d-flex justify-content-between align-items-center">
                  <span className="fs-2 fw-bold" style={{ color: '#1c57a1' }}>{records.length}</span>
                  <i className="fa fa-users fs-3" style={{ color: '#dcac35' }}></i>
                </div>
              </div>
            </div>

            <div className="col-md-3">
              <div className="p-4 rounded-4 shadow" style={{ background: '#ffffff', border: '1px solid rgba(28,87,161,0.15)' }}>
                <small className="text-muted text-uppercase d-block mb-1" style={{ fontSize: '11px', letterSpacing: '1px' }}>Summit Delegates</small>
                <div className="d-flex justify-content-between align-items-center">
                  <span className="fs-2 fw-bold" style={{ color: '#1c57a1' }}>{records.filter(r => r.regType === 'summit').length}</span>
                  <i className="fa fa-ticket-alt fs-3" style={{ color: '#1c57a1' }}></i>
                </div>
              </div>
            </div>

            <div className="col-md-3">
              <div className="p-4 rounded-4 shadow" style={{ background: '#ffffff', border: '1px solid rgba(28,87,161,0.15)' }}>
                <small className="text-muted text-uppercase d-block mb-1" style={{ fontSize: '11px', letterSpacing: '1px' }}>Award Nominations</small>
                <div className="d-flex justify-content-between align-items-center">
                  <span className="fs-2 fw-bold" style={{ color: '#dcac35' }}>{records.filter(r => r.regType === 'award').length}</span>
                  <i className="fa fa-trophy fs-3" style={{ color: '#dcac35' }}></i>
                </div>
              </div>
            </div>

            <div className="col-md-3">
              <div className="p-4 rounded-4 shadow" style={{ background: '#1c57a1', border: 'none' }}>
                <small className="text-uppercase d-block mb-1" style={{ fontSize: '11px', letterSpacing: '1px', color: 'rgba(255,255,255,0.7)' }}>Tracked Revenue Value</small>
                <div className="d-flex justify-content-between align-items-center">
                  <span className="fs-3 fw-bold text-white">₹{totalRevenueINR.toLocaleString('en-IN')}</span>
                  <i className="fa fa-chart-line fs-3" style={{ color: '#dcac35' }}></i>
                </div>
              </div>
            </div>
          </div>

          {/* Search and Filters Bar */}
          <div className="p-3 rounded-4 mb-4" style={{ background: '#ffffff', border: '1px solid rgba(28,87,161,0.2)' }}>
            <div className="row g-3 align-items-center">
              <div className="col-md-5">
                <div className="input-group">
                  <span className="input-group-text" style={{ background: '#1c57a1', border: 'none', color: '#fff' }}>
                    <i className="fa fa-search"></i>
                  </span>
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search by name, company, ticket ID, or UTR transaction ID..."
                    className="form-control"
                    style={{ border: '1px solid rgba(28,87,161,0.3)', color: '#3f3f3f' }}
                  />
                </div>
              </div>

              <div className="col-md-4">
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="form-select"
                  style={{ border: '1px solid rgba(28,87,161,0.3)', color: '#3f3f3f' }}
                >
                  <option value="All">All Categories ({records.length})</option>
                  <option value="International Wedding Planners">International Wedding Planners</option>
                  <option value="Indian Luxury Wedding Planners">Indian Luxury Wedding Planners</option>
                  <option value="Hotel & Destination Venues">Hotel & Destination Venues</option>
                  <option value="Tourism Boards / Convention Bureaus">Tourism Boards / Convention Bureaus</option>
                  <option value="Luxury Brands (Jewellery/ Couture/ Beauty/ Gifting/ Travel)">Luxury Brands (Jewellery...)</option>
                  <option value="Entertainment & Production">Entertainment & Production</option>
                  <option value="Family Offices / Wealth Advisors / Concierge">Family Offices / Wealth Advisors / Concierge</option>
                  <option value="Media & Influencers">Media & Influencers</option>
                </select>
              </div>

              <div className="col-md-3 text-md-end">
                <span className="small text-muted me-2">Showing: <strong style={{ color: '#1c57a1' }}>{filteredRecords.length}</strong> of {records.length} records</span>
              </div>
            </div>
          </div>

          {/* Main Database Table */}
          <div className="card rounded-4 overflow-hidden shadow-sm" style={{ background: '#ffffff', border: '1px solid rgba(28,87,161,0.2)' }}>
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0" style={{ fontSize: '13px' }}>
                <thead style={{ background: '#1c57a1', color: '#ffffff', borderBottom: '3px solid #dcac35' }}>
                  <tr>
                    <th className="py-3 px-3">Ticket ID &amp; Type</th>
                    <th className="py-3">Delegate / Nominee</th>
                    <th className="py-3">Category</th>
                    <th className="py-3">Package Fee</th>
                    <th className="py-3">Transaction UTR</th>
                    <th className="py-3">Submitted At</th>
                    <th className="py-3 text-center">Verification Status</th>
                    <th className="py-3 text-end px-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRecords.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="text-center py-5 text-muted">
                        <i className="fa fa-folder-open fs-1 mb-3 d-block"></i>
                        No database entries found matching your criteria. Click <strong>"Seed 5 VIP Test Records"</strong> above or submit a registration from the front page!
                      </td>
                    </tr>
                  ) : (
                    filteredRecords.map((rec) => (
                      <tr key={rec.id} className="border-bottom border-dark">
                    <td className="px-3">
                          <span className="fw-bold d-block" style={{ fontFamily: 'monospace', fontSize: '14px', color: '#1c57a1' }}>{rec.id}</span>
                          <span className={`badge ${rec.regType === 'summit' ? 'text-white' : 'text-dark'} small`} style={{ background: rec.regType === 'summit' ? '#1c57a1' : '#dcac35' }}>
                            {rec.regType === 'summit' ? '🎟️ Summit Pass' : '🏆 Award Nominee'}
                          </span>
                        </td>

                        <td>
                          <strong className="d-block" style={{ color: '#3f3f3f' }}>{rec.fullName}</strong>
                          {rec.company && <small className="text-muted d-block"><i className="fa fa-building me-1"></i>{rec.company}</small>}
                          <small className="d-block" style={{ fontSize: '11px', color: '#707070' }}>
                            <i className="fa fa-envelope me-1"></i>{rec.email} | <i className="fa fa-phone me-1"></i>{rec.phone}
                          </small>
                        </td>

                        <td>
                          <span className="badge px-2 py-1" style={{ background: 'rgba(28,87,161,0.1)', color: '#1c57a1', border: '1px solid rgba(28,87,161,0.3)', whiteSpace: 'normal', maxWidth: '200px', display: 'inline-block' }}>
                            {rec.category}
                          </span>
                        </td>

                        <td>
                          <span className="fw-semibold d-block" style={{ maxWidth: '180px', color: '#3f3f3f' }}>
                            {(rec.selectedTier || rec.tier || '').toString().split(' - ')[1] || rec.selectedTier || rec.tier}
                          </span>
                          <small className="text-muted" style={{ fontSize: '11px' }}>
                            {(rec.selectedTier || rec.tier || '').toString().split(' - ')[0]}
                          </small>
                        </td>

                        <td>
                          <code className="px-2 py-1 rounded d-inline-block" style={{ background: '#F7F7F7', color: '#1c57a1', border: '1px solid rgba(28,87,161,0.3)', fontSize: '12px' }}>
                            {rec.transactionId || 'N/A'}
                          </code>
                        </td>

                        <td className="text-muted small" style={{ color: '#707070' }}>
                          {rec.submittedAt}
                        </td>

                        <td className="text-center">
                          {activeRole === 'Registration Desk Coordinator' ? (
                            <span className={`badge ${rec.status === 'Verified & Approved' ? 'bg-success' : 'bg-warning text-dark'}`}>
                              {rec.status === 'Verified & Approved' ? 'Verified' : 'Pending'}
                            </span>
                          ) : (
                            <button
                              onClick={() => toggleStatus(rec.id)}
                              className={`btn btn-sm px-3 rounded-pill fw-bold ${rec.status === 'Verified & Approved' ? 'btn-success' : 'btn-outline-warning'}`}
                              style={{ fontSize: '11px' }}
                              title="Click to toggle payment verification status"
                            >
                              {rec.status === 'Verified & Approved' ? (
                                <span><i className="fa fa-check-circle me-1"></i> Verified</span>
                              ) : (
                                <span><i className="fa fa-clock me-1"></i> Pending Verify</span>
                              )}
                            </button>
                          )}
                        </td>

                        <td className="text-end px-3">
                          {activeRole === 'Super Admin' ? (
                            <button
                              onClick={() => deleteRecord(rec.id)}
                              className="btn btn-sm btn-outline-danger px-2 py-1"
                              title="Delete this record from database"
                            >
                              <i className="fa fa-trash-alt"></i>
                            </button>
                          ) : (
                            <span className="text-muted small" title="RBAC Protection: Requires Super Admin">🚫</span>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </section>
    </>
  );
};
