import AdminLayout from "@/components/layouts/admin-layout";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Search } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export default function BusinessTrip() {
  return (
    <AdminLayout>
      <div className="bg-[color:var(--neutral-1)] h-auto flex flex-col gap-4 opacity-100 rounded-[12px] p-6 shadow-[0_1px_3px_0_rgba(15,17,20,0.1)]">
        <div className="w-full h-auto flex justify-between opacity-100">
          <div style={{ fontFamily: "var(--font-head)" }} className="font-semibold text-[24px] leading-[100%] flex items-center">
            Business Trip
          </div>
          <Button variant="gradien" className="w-auto h-[44px] rounded-[8px] px-4 py-3 opacity-100 flex items-center gap-2">
            <Plus className="w-6 h-6"/>
            <div style={{ fontFamily: "var(--font-head)" }} className="font-semibold text-[14px] leading-[100%] tracking-[0]">
              Create Business Trip
            </div>
          </Button>
        </div>
        <div className="w-auto h-auto flex justify-between gap-[10px] rotate-0 opacity-100">
          <Tabs defaultValue="account">
            <TabsList>
              <TabsTrigger value="account" style={{ fontFamily: "var(--font-head)" }} className="flex w-auto h-[32px] rounded-[4px] py-[12px] px-[16px] gap-[4px]">Submitted</TabsTrigger>
              <TabsTrigger value="password" style={{ fontFamily: "var(--font-head)" }} className="flex w-auto h-[32px] rounded-[4px] py-[12px] px-[16px] gap-[4px]">Drafted</TabsTrigger>
            </TabsList>
            <TabsContent value="account"/>
            <TabsContent value="password"/>
          </Tabs>
        </div>
        <div className="flex w-full h-auto gap-[8px] justify-between">
          <div className="flex w-auto h-auto gap-[8px] bg-[color:var(--neutral-3)] items-center px-[12px] py-[4px] rounded-[8px]">
            <Search className="w-6 h-6 text-[color:var(--neutral-6)]"/>
            <div className="w-[1px] h-5 bg-[color:var(--neutral-5)]"/>
            <Input/>
          </div>
          <div className="flex w-auto h-auto gap-[8px]">
            <Select>
              <SelectTrigger className="w-[180px] h-[32px] border-0 bg-[color:var(--neutral-3)] text-[color:var(--neutral-6)]">
                <SelectValue placeholder="Theme" />
              </SelectTrigger>
              <SelectContent className="bg-[color:var(--neutral-1)] text-[color:var(--neutral-6)] border-0">
                <SelectItem value="light">Light</SelectItem>
                <SelectItem value="dark">Dark</SelectItem>
                <SelectItem value="system">System</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger className="w-[180px] h-[36px] border-0 bg-[color:var(--neutral-3)] text-[color:var(--neutral-6)]">
                <SelectValue placeholder="Theme" />
              </SelectTrigger>
              <SelectContent className="bg-[color:var(--neutral-1)] text-[color:var(--neutral-6)] border-0">
                <SelectItem value="light">Light</SelectItem>
                <SelectItem value="dark">Dark</SelectItem>
                <SelectItem value="system">System</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="flex flex-col w-auto h-auto gap-[8px]">
          <div className="flex flex-col w-auto h-auto gap-[12px] rounded-[6px]">
            <Table className="w-full h-auto rounded-[4px] bg-[color:var(--neutral-1)]">
              <TableHeader className="bg-[color:var(--neutral-3)] p-[8px]">
                <TableRow>
                  <TableHead style={{ fontFamily: "var(--font-head)" }} className="text-[14px] font-semibold">Invoice</TableHead>
                  <TableHead style={{ fontFamily: "var(--font-head)" }} className="text-[14px] font-semibold">Invoice</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody className="bg-[color:var(--neutral-1)]">
                <TableRow>
                  <TableCell style={{ fontFamily: "var(--font-head)" }} className="text-[14px] font-normal">INV001</TableCell>
                  <TableCell style={{ fontFamily: "var(--font-head)" }} className="text-[14px] font-normal">INV002</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </div>
        <div>
          
        </div>
      </div>
    </AdminLayout>
  )
}