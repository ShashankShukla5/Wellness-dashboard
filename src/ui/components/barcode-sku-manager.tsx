import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  ScanIcon,
  PlusIcon,
  XIcon,
  CheckIcon,
  AlertTriangleIcon,
  InfoIcon,
  RefreshCwIcon,
  CopyIcon,
  ExternalLinkIcon,
} from "lucide-react";

interface BarcodeData {
  id: string;
  value: string;
  format: string;
  isPrimary: boolean;
  isValid: boolean;
  source: "manual" | "scanned" | "generated" | "imported";
  createdAt: string;
  lastScanned?: string;
  scanCount: number;
}

interface SKUData {
  internal: string;
  supplier: string;
  manufacturer: string;
  upc: string;
  ean: string;
  isbn?: string;
  gtin?: string;
}

interface BarcodeSKUManagerProps {
  productId?: string;
  productTitle?: string;
  initialBarcodes?: BarcodeData[];
  initialSKU?: SKUData;
  onUpdate: (data: { barcodes: BarcodeData[]; sku: SKUData }) => void;
  className?: string;
}

const barcodeFormats = [
  {
    id: "upc-a",
    name: "UPC-A",
    description: "12-digit Universal Product Code",
    length: 12,
  },
  {
    id: "upc-e",
    name: "UPC-E",
    description: "8-digit UPC (compressed)",
    length: 8,
  },
  {
    id: "ean-13",
    name: "EAN-13",
    description: "13-digit European Article Number",
    length: 13,
  },
  { id: "ean-8", name: "EAN-8", description: "8-digit EAN (short)", length: 8 },
  {
    id: "code-128",
    name: "Code 128",
    description: "Variable length alphanumeric",
    length: null,
  },
  {
    id: "code-39",
    name: "Code 39",
    description: "Variable length alphanumeric",
    length: null,
  },
  {
    id: "isbn-10",
    name: "ISBN-10",
    description: "10-digit International Standard Book Number",
    length: 10,
  },
  { id: "isbn-13", name: "ISBN-13", description: "13-digit ISBN", length: 13 },
  {
    id: "gtin-14",
    name: "GTIN-14",
    description: "14-digit Global Trade Item Number",
    length: 14,
  },
];

export default function BarcodeSKUManager({
  productId,
  productTitle,
  initialBarcodes = [],
  initialSKU,
  onUpdate,
  className = "",
}: BarcodeSKUManagerProps) {
  const [barcodes, setBarcodes] = useState<BarcodeData[]>(initialBarcodes);
  const [sku, setSKU] = useState<SKUData>(
    initialSKU || {
      internal: "",
      supplier: "",
      manufacturer: "",
      upc: "",
      ean: "",
      isbn: "",
      gtin: "",
    }
  );

  const [newBarcode, setNewBarcode] = useState("");
  const [selectedFormat, setSelectedFormat] = useState("upc-a");
  const [isScanning, setIsScanning] = useState(false);
  const [autoGenerateSKU, setAutoGenerateSKU] = useState(true);
  const [hardwareConnected, setHardwareConnected] = useState(false);

  // Auto-generate internal SKU
  useEffect(() => {
    if (autoGenerateSKU && productTitle && !sku.internal) {
      const generatedSKU = generateInternalSKU(productTitle);
      setSKU((prev) => ({ ...prev, internal: generatedSKU }));
    }
  }, [productTitle, autoGenerateSKU]);

  // Notify parent of changes
  useEffect(() => {
    onUpdate({ barcodes, sku });
  }, [barcodes, sku, onUpdate]);

  // Simulate hardware connection check
  useEffect(() => {
    const checkHardware = () => {
      // Simulate checking for connected barcode scanners
      setHardwareConnected(Math.random() > 0.3); // 70% chance of being connected
    };

    checkHardware();
    const interval = setInterval(checkHardware, 10000); // Check every 10 seconds
    return () => clearInterval(interval);
  }, []);

  const generateInternalSKU = (title: string): string => {
    const prefix = "NW"; // Nuera Wellness prefix
    const titlePart = title
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "")
      .substring(0, 6);
    const timestamp = Date.now().toString().slice(-4);
    return `${prefix}-${titlePart}-${timestamp}`;
  };

  const validateBarcode = (value: string, format: string): boolean => {
    const formatInfo = barcodeFormats.find((f) => f.id === format);
    if (!formatInfo) return false;

    // Check length for fixed-length formats
    if (formatInfo.length && value.length !== formatInfo.length) {
      return false;
    }

    // Check if it's all digits for numeric formats
    const numericFormats = [
      "upc-a",
      "upc-e",
      "ean-13",
      "ean-8",
      "isbn-10",
      "isbn-13",
      "gtin-14",
    ];

    if (numericFormats.includes(format) && !/^\d+$/.test(value)) {
      return false;
    }

    // Additional validation for specific formats
    switch (format) {
      case "upc-a":
        return validateUPCA(value);
      case "ean-13":
        return validateEAN13(value);
      case "isbn-13":
        return validateISBN13(value);
      default:
        return true;
    }
  };

  const validateUPCA = (value: string): boolean => {
    if (value.length !== 12 || !/^\d{12}$/.test(value)) return false;

    // Calculate check digit
    let sum = 0;
    for (let i = 0; i < 11; i++) {
      sum += parseInt(value[i]) * (i % 2 === 0 ? 1 : 3);
    }
    const checkDigit = (10 - (sum % 10)) % 10;
    return checkDigit === parseInt(value[11]);
  };

  const validateEAN13 = (value: string): boolean => {
    if (value.length !== 13 || !/^\d{13}$/.test(value)) return false;

    // Calculate check digit
    let sum = 0;
    for (let i = 0; i < 12; i++) {
      sum += parseInt(value[i]) * (i % 2 === 0 ? 1 : 3);
    }
    const checkDigit = (10 - (sum % 10)) % 10;
    return checkDigit === parseInt(value[12]);
  };

  const validateISBN13 = (value: string): boolean => {
    if (value.length !== 13 || !/^\d{13}$/.test(value)) return false;
    if (!value.startsWith("978") && !value.startsWith("979")) return false;
    return validateEAN13(value);
  };

  const handleAddBarcode = () => {
    if (!newBarcode.trim()) return;

    const isValid = validateBarcode(newBarcode.trim(), selectedFormat);
    const isDuplicate = barcodes.some((b) => b.value === newBarcode.trim());

    if (isDuplicate) {
      alert("This barcode already exists for this product.");
      return;
    }

    const newBarcodeData: BarcodeData = {
      id: `barcode_${Date.now()}`,
      value: newBarcode.trim(),
      format: selectedFormat,
      isPrimary: barcodes.length === 0, // First barcode is primary
      isValid,
      source: "manual",
      createdAt: new Date().toISOString(),
      scanCount: 0,
    };

    setBarcodes((prev) => [...prev, newBarcodeData]);
    setNewBarcode("");

    // Auto-populate SKU fields if they're empty
    if (isValid) {
      const format = barcodeFormats.find((f) => f.id === selectedFormat);
      if (format?.id === "upc-a" && !sku.upc) {
        setSKU((prev) => ({ ...prev, upc: newBarcode.trim() }));
      } else if (format?.id === "ean-13" && !sku.ean) {
        setSKU((prev) => ({ ...prev, ean: newBarcode.trim() }));
      } else if (format?.id.includes("isbn") && !sku.isbn) {
        setSKU((prev) => ({ ...prev, isbn: newBarcode.trim() }));
      } else if (format?.id === "gtin-14" && !sku.gtin) {
        setSKU((prev) => ({ ...prev, gtin: newBarcode.trim() }));
      }
    }
  };

  const handleRemoveBarcode = (barcodeId: string) => {
    setBarcodes((prev) => {
      const updated = prev.filter((b) => b.id !== barcodeId);
      // If we removed the primary barcode, make the first remaining one primary
      if (updated.length > 0 && !updated.some((b) => b.isPrimary)) {
        updated[0].isPrimary = true;
      }
      return updated;
    });
  };

  const handleSetPrimary = (barcodeId: string) => {
    setBarcodes((prev) =>
      prev.map((b) => ({ ...b, isPrimary: b.id === barcodeId }))
    );
  };

  const handleScanBarcode = async () => {
    if (!hardwareConnected) {
      alert(
        "No barcode scanner detected. Please connect a compatible scanner and try again."
      );
      return;
    }

    setIsScanning(true);

    // Simulate barcode scanning
    setTimeout(() => {
      const simulatedBarcodes = [
        "123456789012", // UPC-A
        "1234567890123", // EAN-13
        "9781234567890", // ISBN-13
      ];
      const scannedValue =
        simulatedBarcodes[Math.floor(Math.random() * simulatedBarcodes.length)];

      // Auto-detect format
      let detectedFormat = "code-128";
      if (scannedValue.length === 12 && /^\d{12}$/.test(scannedValue)) {
        detectedFormat = "upc-a";
      } else if (scannedValue.length === 13 && /^\d{13}$/.test(scannedValue)) {
        if (scannedValue.startsWith("978") || scannedValue.startsWith("979")) {
          detectedFormat = "isbn-13";
        } else {
          detectedFormat = "ean-13";
        }
      }

      setNewBarcode(scannedValue);
      setSelectedFormat(detectedFormat);
      setIsScanning(false);
    }, 2000);
  };

  const generateBarcode = (format: string) => {
    let generated = "";
    const formatInfo = barcodeFormats.find((f) => f.id === format);

    if (formatInfo?.length) {
      // Generate random digits for the specified length
      for (let i = 0; i < formatInfo.length - 1; i++) {
        generated += Math.floor(Math.random() * 10);
      }

      // Calculate and append check digit for supported formats
      if (format === "upc-a") {
        let sum = 0;
        for (let i = 0; i < 11; i++) {
          sum += parseInt(generated[i]) * (i % 2 === 0 ? 1 : 3);
        }
        const checkDigit = (10 - (sum % 10)) % 10;
        generated += checkDigit;
      } else if (format === "ean-13") {
        let sum = 0;
        for (let i = 0; i < 12; i++) {
          sum += parseInt(generated[i]) * (i % 2 === 0 ? 1 : 3);
        }
        const checkDigit = (10 - (sum % 10)) % 10;
        generated += checkDigit;
      } else {
        generated += Math.floor(Math.random() * 10);
      }
    } else {
      // For variable length formats, generate a reasonable length
      const length = Math.floor(Math.random() * 10) + 8;
      for (let i = 0; i < length; i++) {
        generated += Math.floor(Math.random() * 10);
      }
    }

    setNewBarcode(generated);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* SKU Management */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center">
            <ScanIcon className="w-5 h-5 mr-2" />
            SKU & Product Identifiers
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Auto-generate toggle */}
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-slate-900">
                Auto-generate internal SKU
              </h4>
              <p className="text-sm text-slate-600">
                Automatically create SKU from product title
              </p>
            </div>
            <Switch
              checked={autoGenerateSKU}
              onCheckedChange={setAutoGenerateSKU}
            />
          </div>

          {/* SKU Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="internal-sku">Internal SKU *</Label>
              <div className="flex space-x-2 mt-1">
                <Input
                  id="internal-sku"
                  value={sku.internal}
                  onChange={(e) =>
                    setSKU((prev) => ({ ...prev, internal: e.target.value }))
                  }
                  placeholder="NW-TSHIRT-2024"
                  disabled={autoGenerateSKU}
                />

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => copyToClipboard(sku.internal)}
                  disabled={!sku.internal}
                >
                  <CopyIcon className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-xs text-slate-600 mt-1">
                Your internal product identifier
              </p>
            </div>

            <div>
              <Label htmlFor="supplier-sku">Supplier SKU</Label>
              <Input
                id="supplier-sku"
                value={sku.supplier}
                onChange={(e) =>
                  setSKU((prev) => ({ ...prev, supplier: e.target.value }))
                }
                placeholder="SUPP-12345"
                className="mt-1"
              />

              <p className="text-xs text-slate-600 mt-1">
                Supplier's product code
              </p>
            </div>

            <div>
              <Label htmlFor="manufacturer-sku">Manufacturer SKU</Label>
              <Input
                id="manufacturer-sku"
                value={sku.manufacturer}
                onChange={(e) =>
                  setSKU((prev) => ({ ...prev, manufacturer: e.target.value }))
                }
                placeholder="MFG-67890"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="upc">UPC</Label>
              <Input
                id="upc"
                value={sku.upc}
                onChange={(e) =>
                  setSKU((prev) => ({ ...prev, upc: e.target.value }))
                }
                placeholder="123456789012"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="ean">EAN</Label>
              <Input
                id="ean"
                value={sku.ean}
                onChange={(e) =>
                  setSKU((prev) => ({ ...prev, ean: e.target.value }))
                }
                placeholder="1234567890123"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="gtin">GTIN</Label>
              <Input
                id="gtin"
                value={sku.gtin}
                onChange={(e) =>
                  setSKU((prev) => ({ ...prev, gtin: e.target.value }))
                }
                placeholder="12345678901234"
                className="mt-1"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Barcode Management */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center justify-between">
            <span className="flex items-center">
              <ScanIcon className="w-5 h-5 mr-2" />
              Barcode Management
            </span>
            <div className="flex items-center space-x-2">
              <div
                className={`w-2 h-2 rounded-full ${hardwareConnected ? "bg-green-500" : "bg-red-500"}`}
              />

              <span className="text-sm text-slate-600">
                {hardwareConnected ? "Scanner Connected" : "No Scanner"}
              </span>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Add New Barcode */}
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <Label htmlFor="new-barcode">Barcode Value</Label>
                <div className="flex space-x-2 mt-1">
                  <Input
                    id="new-barcode"
                    value={newBarcode}
                    onChange={(e) => setNewBarcode(e.target.value)}
                    placeholder="Enter or scan barcode"
                    onKeyDown={(e) => e.key === "Enter" && handleAddBarcode()}
                  />

                  <Button
                    variant="outline"
                    onClick={handleScanBarcode}
                    disabled={isScanning || !hardwareConnected}
                  >
                    {isScanning ? (
                      <RefreshCwIcon className="w-4 h-4 animate-spin" />
                    ) : (
                      <ScanIcon className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              </div>

              <div>
                <Label htmlFor="barcode-format">Format</Label>
                <Select
                  value={selectedFormat}
                  onValueChange={setSelectedFormat}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {barcodeFormats.map((format) => (
                      <SelectItem key={format.id} value={format.id}>
                        <div>
                          <div className="font-medium">{format.name}</div>
                          <div className="text-xs text-slate-600">
                            {format.description}
                          </div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex space-x-2">
              <Button onClick={handleAddBarcode} disabled={!newBarcode.trim()}>
                <PlusIcon className="w-4 h-4 mr-2" />
                Add Barcode
              </Button>
              <Button
                variant="outline"
                onClick={() => generateBarcode(selectedFormat)}
              >
                Generate Sample
              </Button>
            </div>

            {newBarcode && (
              <div className="p-3 bg-slate-50 rounded-lg">
                <div className="flex items-center space-x-2">
                  {validateBarcode(newBarcode, selectedFormat) ? (
                    <CheckIcon className="w-4 h-4 text-green-600" />
                  ) : (
                    <AlertTriangleIcon className="w-4 h-4 text-red-600" />
                  )}
                  <span className="text-sm">
                    {validateBarcode(newBarcode, selectedFormat)
                      ? "Valid barcode format"
                      : "Invalid barcode format"}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Existing Barcodes */}
          {barcodes.length > 0 && (
            <div className="space-y-3">
              <Label>Existing Barcodes</Label>
              {barcodes.map((barcode) => (
                <div
                  key={barcode.id}
                  className="flex items-center justify-between p-3 border border-slate-200 rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    <div className="font-mono text-lg font-semibold">
                      {barcode.value}
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="secondary">
                        {barcodeFormats.find((f) => f.id === barcode.format)
                          ?.name || barcode.format}
                      </Badge>
                      {barcode.isPrimary && (
                        <Badge variant="default">Primary</Badge>
                      )}
                      {!barcode.isValid && (
                        <Badge variant="destructive">Invalid</Badge>
                      )}
                      <Badge variant="outline">{barcode.scanCount} scans</Badge>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    {!barcode.isPrimary && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleSetPrimary(barcode.id)}
                      >
                        Set Primary
                      </Button>
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => copyToClipboard(barcode.value)}
                    >
                      <CopyIcon className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleRemoveBarcode(barcode.id)}
                    >
                      <XIcon className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Hardware Integration Info */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start space-x-2">
              <InfoIcon className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />

              <div className="text-sm text-blue-800">
                <p className="font-medium mb-2">Hardware Integration</p>
                <ul className="space-y-1 text-xs">
                  <li>• Supports USB and Bluetooth barcode scanners</li>
                  <li>
                    • Compatible with Zebra, Honeywell, and Datalogic scanners
                  </li>
                  <li>• Real-time scanning for POS transactions</li>
                  <li>• Automatic format detection and validation</li>
                </ul>
                <Button
                  variant="link"
                  size="sm"
                  className="p-0 h-auto text-blue-600 mt-2"
                >
                  <ExternalLinkIcon className="w-3 h-3 mr-1" />
                  View compatible hardware
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
