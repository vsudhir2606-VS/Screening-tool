import React, { useState, useContext } from 'react';
import { DataContext } from '../context/DataContext';
import type { Customer, RPL } from '../types';
import SearchableInput from '../components/SearchableInput';
import { useClipboard } from '../hooks/useClipboard';
import { CopyIcon, CheckIcon } from '../components/icons';

const HomePage: React.FC = () => {
  const context = useContext(DataContext);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [selectedRpl, setSelectedRpl] = useState<RPL | null>(null);
  const [customerQuery, setCustomerQuery] = useState('');
  const [rplQuery, setRplQuery] = useState('');
  const [result, setResult] = useState<string>('');
  const [copyStatus, copy] = useClipboard();
  const [useCompactFormat, setUseCompactFormat] = useState(false);

  if (!context) {
    return <div>Loading...</div>;
  }

  const { customers, rpls } = context;

  const handleGenerate = () => {
    if (selectedCustomer && selectedRpl) {
      const generatedResult = useCompactFormat
        ? `SPLF-FalseSPLMatch-Customer and RPL are different cust address- ${selectedCustomer.address}, RPL address- ${selectedRpl.address}`
        : `SPLF - False SPL Match- Customer and RPL are different.
Customer
Name- ${selectedCustomer.name}
address- ${selectedCustomer.address}
 
RPL - 
Name - ${selectedRpl.name}
address - ${selectedRpl.address}`;
      setResult(generatedResult);
    } else {
      setResult('');
    }
  };

  const handleClear = () => {
    setSelectedCustomer(null);
    setSelectedRpl(null);
    setResult('');
    setCustomerQuery('');
    setRplQuery('');
    setUseCompactFormat(false);
  };
  
  const handleCustomerSelect = (customer: Customer | null) => {
    setSelectedCustomer(customer);
  }

  const handleRplSelect = (rpl: RPL | null) => {
    setSelectedRpl(rpl);
  }


  const isGenerateDisabled = !selectedCustomer || !selectedRpl;

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">Screening Portal</h1>
        <p className="mt-3 text-lg text-slate-600 max-w-2xl mx-auto">Select a customer and a restricted party to generate a screening comment.</p>
      </div>
      <div className="bg-white/60 backdrop-blur-sm p-6 sm:p-8 rounded-2xl shadow-lg border border-slate-200/80 max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Search Customer</label>
            <SearchableInput<Customer>
              placeholder="Type to search customers..."
              data={customers}
              onSelect={handleCustomerSelect}
              displayKey="name"
              value={customerQuery}
              onChange={(e) => setCustomerQuery(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Search Restricted Party (RPL)</label>
            <SearchableInput<RPL>
              placeholder="Type to search RPLs..."
              data={rpls}
              onSelect={handleRplSelect}
              displayKey="name"
              value={rplQuery}
              onChange={(e) => setRplQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <div className="flex items-center">
            <input
                id="compact-format-checkbox"
                type="checkbox"
                checked={useCompactFormat}
                onChange={(e) => setUseCompactFormat(e.target.checked)}
                className="h-4 w-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500"
            />
            <label htmlFor="compact-format-checkbox" className="ml-2 block text-sm text-slate-700 cursor-pointer">
                Compact Format
            </label>
          </div>
          <button
            onClick={handleGenerate}
            disabled={isGenerateDisabled}
            className="w-full sm:w-auto px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-sm hover:bg-indigo-700 disabled:bg-slate-400 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all transform hover:-translate-y-0.5"
          >
            Generate
          </button>
          <button
            onClick={handleClear}
            className="w-full sm:w-auto px-8 py-3 bg-slate-200 text-slate-700 font-semibold rounded-lg shadow-sm hover:bg-slate-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-400 transition-all transform hover:-translate-y-0.5"
          >
            Clear Selection
          </button>
        </div>
      </div>

      {result && (
        <div className="bg-white/60 backdrop-blur-sm p-6 sm:p-8 rounded-2xl shadow-lg border border-slate-200/80 max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-semibold text-slate-800">Generated Comment</h2>
            <button
              onClick={() => copy(result)}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-indigo-600 bg-indigo-100 rounded-lg hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
            >
              {copyStatus === 'copied' ? <CheckIcon /> : <CopyIcon />}
              {copyStatus === 'copied' ? 'Copied!' : 'Copy'}
            </button>
          </div>
          <pre className="bg-slate-100/80 p-4 rounded-lg whitespace-pre-wrap font-sans text-slate-700 text-sm border border-slate-200">
            {result}
          </pre>
        </div>
      )}
    </div>
  );
};

export default HomePage;
