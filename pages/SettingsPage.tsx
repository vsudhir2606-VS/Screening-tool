import React, { useContext, useRef, useState } from 'react';
import { DataContext } from '../context/DataContext';
import { AuthContext } from '../context/AuthContext';
import { ArrowUpTrayIcon, ArrowDownTrayIcon, ShieldExclamationIcon, DeleteIcon } from '../components/icons';

const UserManagement: React.FC = () => {
    const authContext = useContext(AuthContext);
    const [newUsername, setNewUsername] = useState('');

    if (!authContext) return null;
    const { users, addUser, deleteUser, toggleAdminStatus, currentUser } = authContext;

    const handleAddUser = (e: React.FormEvent) => {
        e.preventDefault();
        if (newUsername.trim()) {
            addUser(newUsername.trim());
            setNewUsername('');
        }
    };

    return (
        <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-md border border-slate-200 space-y-6">
            <h2 className="text-2xl font-semibold text-slate-800 border-b border-slate-200 pb-3">User Management</h2>
            
            <form onSubmit={handleAddUser} className="flex items-end gap-4">
                <div className="flex-grow">
                    <label htmlFor="new-username" className="block text-sm font-medium text-slate-700">Add New User</label>
                    <input
                        id="new-username"
                        type="text"
                        value={newUsername}
                        onChange={(e) => setNewUsername(e.target.value)}
                        placeholder="Enter username"
                        className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500"
                    />
                </div>
                <button type="submit" className="px-5 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 shadow-sm transition-colors">Add User</button>
            </form>

            <div className="space-y-3">
                <h3 className="text-lg font-medium text-slate-700">Existing Users</h3>
                <ul className="divide-y divide-slate-200 border rounded-lg">
                    {users.map(user => (
                        <li key={user.username} className="flex items-center justify-between p-3">
                            <div>
                                <span className="font-medium text-slate-800">{user.username}</span>
                                {user.username === currentUser?.username && <span className="text-xs text-indigo-600 ml-2">(You)</span>}
                            </div>
                            <div className="flex items-center gap-4">
                                <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={user.isAdmin}
                                        onChange={() => toggleAdminStatus(user.username)}
                                        disabled={user.username === 'vsudhir'}
                                        className="h-4 w-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500 disabled:opacity-50"
                                    />
                                    Admin
                                </label>
                                {user.username !== 'vsudhir' && (
                                     <button
                                        onClick={() => deleteUser(user.username)}
                                        className="text-slate-400 hover:text-red-600 p-1 rounded-full hover:bg-red-100 transition-colors"
                                        aria-label={`Delete user ${user.username}`}
                                    >
                                        <DeleteIcon />
                                    </button>
                                )}
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}


const ResetConfirmationModal: React.FC<{
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
}> = ({ isOpen, onClose, onConfirm }) => {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    if (!isOpen) return null;

    const handleConfirmClick = () => {
        if (password === "Hub123") {
            onConfirm();
            handleClose();
        } else {
            setError('Incorrect password. Please try again.');
        }
    };
    
    const handleClose = () => {
        setPassword('');
        setError('');
        onClose();
    }

    return (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex justify-center items-center z-50" onClick={handleClose}>
            <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-sm" onClick={(e) => e.stopPropagation()}>
                <h2 className="text-xl font-bold mb-4 text-slate-800">Confirm Reset</h2>
                <p className="text-sm text-slate-600 mb-4">This action is irreversible. Please enter the password to confirm you want to reset all application data.</p>
                <div>
                    <label htmlFor="reset-password" className="block text-sm font-medium text-slate-700">Password</label>
                    <input
                        id="reset-password"
                        type="password"
                        value={password}
                        onChange={(e) => { setPassword(e.target.value); setError(''); }}
                        className={`mt-1 block w-full px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 ${error ? 'border-red-500 focus:ring-red-500/50 focus:border-red-500' : 'border-slate-300 focus:ring-indigo-500/50 focus:border-indigo-500'}`}
                    />
                    {error && <p className="text-red-600 text-xs mt-1">{error}</p>}
                </div>
                <div className="flex justify-end gap-4 pt-6">
                    <button type="button" onClick={handleClose} className="px-4 py-2 bg-slate-200 text-slate-800 rounded-lg hover:bg-slate-300 transition-colors">Cancel</button>
                    <button type="button" onClick={handleConfirmClick} className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 shadow-sm transition-colors">Confirm Reset</button>
                </div>
            </div>
        </div>
    );
};


const SettingsPage: React.FC = () => {
    const dataContext = useContext(DataContext);
    const authContext = useContext(AuthContext);
    const importInputRef = useRef<HTMLInputElement>(null);
    const [isResetModalOpen, setIsResetModalOpen] = useState(false);

    if (!dataContext || !authContext) {
        return <div>Loading...</div>;
    }

    const { exportDataToExcel, importDataFromExcel, clearAllData } = dataContext;
    const { currentUser } = authContext;

    const handleImportClick = () => {
        importInputRef.current?.click();
    };

    const handleFileImport = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            importDataFromExcel(file);
        }
        if (event.target) {
            event.target.value = '';
        }
    };

    return (
        <>
            <div className="space-y-8">
                <div>
                    <h1 className="text-4xl font-bold tracking-tight text-slate-900">Settings</h1>
                    <p className="mt-2 text-lg text-slate-600">Manage your application data and settings.</p>
                </div>

                {currentUser?.isAdmin && <UserManagement />}
                
                <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-md border border-slate-200 space-y-6">
                    <h2 className="text-2xl font-semibold text-slate-800 border-b border-slate-200 pb-3">Data Management</h2>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <input
                            type="file"
                            ref={importInputRef}
                            onChange={handleFileImport}
                            className="hidden"
                            accept=".xlsx, .xls"
                            id="import-data-input"
                        />
                        <button
                            onClick={handleImportClick}
                            className="w-full sm:w-auto flex-1 flex items-center justify-center gap-3 px-4 py-3 text-sm font-medium border border-slate-300 bg-white text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                            title="Restore data from an Excel file. This will overwrite all current data."
                        >
                            <ArrowUpTrayIcon />
                            Restore from Excel
                        </button>
                        <button
                            onClick={exportDataToExcel}
                            className="w-full sm:w-auto flex-1 flex items-center justify-center gap-3 px-4 py-3 text-sm font-medium border border-slate-300 bg-white text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                            title="Backup all customers, RPLs, and comments to a single Excel file."
                        >
                            <ArrowDownTrayIcon />
                            Backup to Excel
                        </button>
                    </div>
                </div>

                <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-md border border-slate-200 space-y-6">
                    <h2 className="text-2xl font-semibold text-slate-800 border-b border-slate-200 pb-3">About This Tool</h2>
                    <div>
                        <p className="text-slate-600 mb-4">This tool is designed to streamline the customer screening process. Key features include:</p>
                        <ul className="list-disc list-inside space-y-2 text-slate-700">
                            <li><strong>Secure User Access:</strong> Login system with admin-controlled user management.</li>
                            <li><strong>Customer & RPL Management:</strong> Add, edit, delete, and search your data.</li>
                            <li><strong>Bulk Upload:</strong> Quickly populate customer and RPL lists from Excel files.</li>
                            <li><strong>Duplicate Detection:</strong> Automatically identify and clean duplicate entries.</li>
                            <li><strong>Screening Generation:</strong> Create comparison comments between customers and RPLs.</li>
                            <li><strong>Comment Library:</strong> Manage a list of standard, reusable comments.</li>
                            <li><strong>Reference Data:</strong> Quick lookups for country codes and standard approvals.</li>
                            <li><strong>Data Portability:</strong> Full data backup and restore using Excel.</li>
                        </ul>
                    </div>
                </div>

                <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-md border border-red-200 ring-1 ring-red-100 space-y-4">
                    <h2 className="text-2xl font-semibold text-red-800">Danger Zone</h2>
                    <div className="flex flex-col sm:flex-row justify-between items-center bg-red-50 p-4 rounded-lg">
                        <div>
                            <h3 className="font-bold text-red-700">Reset All Data</h3>
                            <p className="text-sm text-red-600">This will permanently delete all customers, RPLs, and comments, resetting the application to its initial state. This action cannot be undone.</p>
                        </div>
                        { currentUser?.isAdmin &&
                            <button
                                onClick={() => setIsResetModalOpen(true)}
                                className="mt-3 sm:mt-0 sm:ml-4 flex-shrink-0 flex items-center gap-2 px-4 py-2 bg-red-600 text-white font-semibold rounded-lg shadow-sm hover:bg-red-700 transition-colors"
                            >
                                <ShieldExclamationIcon />
                                Reset Application
                            </button>
                        }
                    </div>
                </div>

            </div>
            <ResetConfirmationModal 
                isOpen={isResetModalOpen}
                onClose={() => setIsResetModalOpen(false)}
                onConfirm={clearAllData}
            />
        </>
    );
};

export default SettingsPage;