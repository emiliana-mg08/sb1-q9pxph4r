import React, { useState, useCallback } from 'react';
import { Upload, FileText, Download, AlertCircle, CheckCircle, Loader } from 'lucide-react';
import { useStartupContext } from '../context/StartupContext';

export function DocumentProcessor() {
  const [dragActive, setDragActive] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [processedFiles, setProcessedFiles] = useState<Array<{
    name: string;
    status: 'success' | 'error';
    extractedData?: any;
    error?: string;
  }>>([]);

  const { addStartupData } = useStartupContext();

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const files = Array.from(e.dataTransfer.files);
    processFiles(files);
  }, []);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      processFiles(files);
    }
  };

  const processFiles = async (files: File[]) => {
    setProcessing(true);
    const results = [];

    for (const file of files) {
      try {
        // Simular processamento de documento
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Dados simulados extraídos do documento
        const extractedData = {
          startups: Math.floor(Math.random() * 100) + 50,
          investments: Math.floor(Math.random() * 1000) + 500,
          sectors: ['FinTech', 'HealthTech', 'EdTech', 'AgTech'].slice(0, Math.floor(Math.random() * 4) + 1),
          regions: ['São Paulo', 'Rio de Janeiro', 'Minas Gerais'].slice(0, Math.floor(Math.random() * 3) + 1)
        };

        addStartupData(extractedData);

        results.push({
          name: file.name,
          status: 'success' as const,
          extractedData
        });
      } catch (error) {
        results.push({
          name: file.name,
          status: 'error' as const,
          error: 'Erro ao processar documento'
        });
      }
    }

    setProcessedFiles(prev => [...prev, ...results]);
    setProcessing(false);
  };

  const generateReport = () => {
    // Simular geração de relatório
    const reportData = {
      timestamp: new Date().toISOString(),
      processedFiles: processedFiles.length,
      totalStartups: processedFiles.reduce((acc, file) => 
        acc + (file.extractedData?.startups || 0), 0
      )
    };

    const blob = new Blob([JSON.stringify(reportData, null, 2)], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'startup-analysis-report.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Processamento de Documentos</h2>
        <p className="text-gray-600 mt-1">Extraia dados de startups automaticamente de PDFs e documentos</p>
      </div>

      {/* Upload Area */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <div
          className={`border-2 border-dashed rounded-lg p-12 text-center transition-all duration-200 ${
            dragActive
              ? 'border-blue-400 bg-blue-50'
              : 'border-gray-300 hover:border-gray-400'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Arraste documentos aqui ou clique para selecionar
          </h3>
          <p className="text-gray-500 mb-4">
            Suporte para PDF, DOC, DOCX e outros formatos de documento
          </p>
          <input
            type="file"
            multiple
            accept=".pdf,.doc,.docx,.txt"
            onChange={handleFileInput}
            className="hidden"
            id="file-upload"
          />
          <label
            htmlFor="file-upload"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
          >
            Selecionar Arquivos
          </label>
        </div>
      </div>

      {/* Processing Status */}
      {processing && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <Loader className="w-5 h-5 text-blue-600 animate-spin" />
            <span className="text-gray-900 font-medium">Processando documentos...</span>
          </div>
        </div>
      )}

      {/* Processed Files */}
      {processedFiles.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Documentos Processados</h3>
              <button
                onClick={generateReport}
                className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Gerar Relatório</span>
              </button>
            </div>
          </div>
          <div className="divide-y divide-gray-200">
            {processedFiles.map((file, index) => (
              <div key={index} className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    {file.status === 'success' ? (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-red-500" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <FileText className="w-4 h-4 text-gray-400" />
                      <span className="font-medium text-gray-900">{file.name}</span>
                    </div>
                    {file.status === 'success' && file.extractedData && (
                      <div className="mt-2 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className="text-gray-500">Startups:</span>
                          <span className="ml-1 font-medium">{file.extractedData.startups}</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Investimentos:</span>
                          <span className="ml-1 font-medium">R$ {file.extractedData.investments}M</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Setores:</span>
                          <span className="ml-1 font-medium">{file.extractedData.sectors.length}</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Regiões:</span>
                          <span className="ml-1 font-medium">{file.extractedData.regions.length}</span>
                        </div>
                      </div>
                    )}
                    {file.status === 'error' && (
                      <p className="mt-1 text-sm text-red-600">{file.error}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}