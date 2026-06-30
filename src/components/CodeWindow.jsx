function CodeWindow() {
  return (
    <div className="rounded-xl border border-surface bg-ink shadow-2xl shadow-accent/10 overflow-hidden w-full max-w-md">
      <div className="flex items-center gap-1.5 px-4 py-3 bg-[#1f1f23] border-b border-white/5">
        <span className="w-3 h-3 rounded-full bg-[#ff5f57]"></span>
        <span className="w-3 h-3 rounded-full bg-[#febc2e]"></span>
        <span className="w-3 h-3 rounded-full bg-[#28c840]"></span>
        <span className="ml-3 text-xs text-white/40 font-mono">booking_views.py</span>
      </div>
      <div className="p-4 md:p-5 text-[11px] md:text-[13px] leading-relaxed font-mono text-white/80 overflow-x-auto">
        <div><span className="text-[#c586c0]">class</span> <span className="text-[#4ec9b0]">BookingViewSet</span>(ModelViewSet):</div>
        <div className="pl-4"><span className="text-[#9cdcfe]">queryset</span> = Booking.objects.all()</div>
        <div className="pl-4"><span className="text-[#9cdcfe]">permission_classes</span> = [IsAuthenticated]</div>
        <div className="pl-4 h-4"></div>
        <div className="pl-4"><span className="text-[#c586c0]">def</span> <span className="text-[#dcdcaa]">perform_create</span>(self, serializer):</div>
        <div className="pl-8">serializer.save(user=self.request.user)</div>
        <div className="pl-8">send_confirmation_email(serializer.instance)</div>
      </div>
    </div>
  )
}

export default CodeWindow