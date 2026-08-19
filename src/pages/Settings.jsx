import { useState } from 'react'
import { Settings as SettingsIcon, Store, Banknote, Tag, Save, Trash2, Plus } from 'lucide-react'
import { useSettingsStore } from '../store/settingsStore'
import { PageHeader, Card, CardHeader, CardBody, Button, Field, Input, ConfirmDialog } from '../components/ui'
import { toast } from '../lib/toast'

export default function Settings() {
  const settings = useSettingsStore((s) => s)
  const update = useSettingsStore((s) => s.update)

  const [profile, setProfile] = useState({
    farmName: settings.farmName,
    farmEmail: settings.farmEmail,
    farmPhone: settings.farmPhone,
    farmAddress: settings.farmAddress,
  })
  const [shop, setShop] = useState({
    deliveryFee: settings.deliveryFee,
    freeDeliveryThreshold: settings.freeDeliveryThreshold,
    deliveryDays: settings.deliveryDays,
  })
  const [newCode, setNewCode] = useState({ code: '', type: 'percent', value: '' })
  const [removing, setRemoving] = useState(null)

  const saveProfile = () => {
    if (!profile.farmName.trim()) {
      toast.error('Farm name is required')
      return
    }
    update(profile)
    toast.success('Farm profile saved')
  }

  const saveShop = () => {
    if (Number(shop.deliveryFee) < 0 || Number(shop.freeDeliveryThreshold) < 0) {
      toast.error('Values cannot be negative')
      return
    }
    update({
      deliveryFee: Number(shop.deliveryFee) || 0,
      freeDeliveryThreshold: Number(shop.freeDeliveryThreshold) || 0,
      deliveryDays: Number(shop.deliveryDays) || 3,
    })
    toast.success('Shop settings saved')
  }

  const addCode = () => {
    const code = newCode.code.trim().toUpperCase()
    if (!code || !newCode.value) {
      toast.error('Code and value are required')
      return
    }
    if (settings.discountCodes.some((c) => c.code === code)) {
      toast.error('This code already exists')
      return
    }
    update({
      discountCodes: [
        ...settings.discountCodes,
        { code, type: newCode.type, value: Number(newCode.value) || 0, active: true },
      ],
    })
    setNewCode({ code: '', type: 'percent', value: '' })
    toast.success(`Code ${code} added`)
  }

  const toggleCode = (code) => {
    update({
      discountCodes: settings.discountCodes.map((c) =>
        c.code === code ? { ...c, active: !c.active } : c
      ),
    })
  }

  const _typeLabel = (t) =>
    t === 'percent' ? '% off' : t === 'free-delivery' ? 'Free delivery' : 'Fixed amount'

  return (
    <div>
      <PageHeader
        icon={SettingsIcon}
        title="Settings"
        subtitle="Farm profile, shop rules and discount codes"
        breadcrumb="System"
      />

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Farm Profile" subtitle="Shown in the storefront and receipts" icon={Store} />
          <CardBody className="space-y-4">
            <Field label="Farm Name">
              <Input value={profile.farmName} onChange={(e) => setProfile({ ...profile, farmName: e.target.value })} />
            </Field>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Contact Email">
                <Input type="email" value={profile.farmEmail} onChange={(e) => setProfile({ ...profile, farmEmail: e.target.value })} />
              </Field>
              <Field label="Contact Phone">
                <Input value={profile.farmPhone} onChange={(e) => setProfile({ ...profile, farmPhone: e.target.value })} />
              </Field>
            </div>
            <Field label="Farm Address">
              <Input value={profile.farmAddress} onChange={(e) => setProfile({ ...profile, farmAddress: e.target.value })} />
            </Field>
            <Button icon={Save} onClick={saveProfile}>Save Profile</Button>
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="Shop Settings" subtitle="Delivery pricing and rules" icon={Banknote} />
          <CardBody className="space-y-4">
            <div className="grid sm:grid-cols-3 gap-4">
              <Field label="Delivery Fee (₦)">
                <Input type="number" min="0" value={shop.deliveryFee} onChange={(e) => setShop({ ...shop, deliveryFee: e.target.value })} />
              </Field>
              <Field label="Free Delivery Over (₦)">
                <Input type="number" min="0" value={shop.freeDeliveryThreshold} onChange={(e) => setShop({ ...shop, freeDeliveryThreshold: e.target.value })} />
              </Field>
              <Field label="Delivery Days">
                <Input type="number" min="1" value={shop.deliveryDays} onChange={(e) => setShop({ ...shop, deliveryDays: e.target.value })} />
              </Field>
            </div>
            <p className="text-xs text-stone-400">
              Orders above ₦{Number(shop.freeDeliveryThreshold).toLocaleString()} get free delivery. Delivery takes about {shop.deliveryDays} business days.
            </p>
            <Button icon={Save} onClick={saveShop}>Save Shop Settings</Button>
          </CardBody>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader title="Discount Codes" subtitle="Apply in the shop cart — one code per order" icon={Tag} />
        <CardBody>
          <div className="grid sm:grid-cols-[1fr_140px_140px_auto] gap-2 mb-4 items-end">
            <Field label="Code">
              <Input
                value={newCode.code}
                onChange={(e) => setNewCode({ ...newCode, code: e.target.value.toUpperCase() })}
                placeholder="e.g. FARM15"
              />
            </Field>
            <Field label="Type">
              <Input
                as="select"
                value={newCode.type}
                onChange={(e) => setNewCode({ ...newCode, type: e.target.value })}
              >
                <option value="percent">Percent off</option>
                <option value="fixed">Fixed amount</option>
                <option value="free-delivery">Free delivery</option>
              </Input>
            </Field>
            <Field label={newCode.type === 'free-delivery' ? 'Value' : 'Value'}>
              <Input
                type="number"
                min="0"
                value={newCode.value}
                onChange={(e) => setNewCode({ ...newCode, value: e.target.value })}
                placeholder={newCode.type === 'percent' ? 'e.g. 10' : 'e.g. 500'}
              />
            </Field>
            <Button icon={Plus} onClick={addCode} className="h-9">Add</Button>
          </div>

          {settings.discountCodes.length === 0 ? (
            <p className="text-sm text-stone-400 text-center py-6">No discount codes yet</p>
          ) : (
            <div className="space-y-2">
              {settings.discountCodes.map((c) => (
                <div key={c.code} className="flex items-center justify-between gap-3 bg-stone-50 rounded-xl px-4 py-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="font-bold text-stone-800">{c.code}</span>
                    <span className="text-xs text-stone-500 capitalize">
                      {c.type === 'percent' ? `${c.value}% off` : c.type === 'free-delivery' ? 'Free delivery' : `₦${c.value} off`}
                    </span>
                    <span className={`text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full ${
                      c.active ? 'bg-emerald-100 text-emerald-700' : 'bg-stone-200 text-stone-500'
                    }`}>
                      {c.active ? 'Active' : 'Paused'}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => toggleCode(c.code)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${
                        c.active
                          ? 'text-amber-700 bg-amber-50 hover:bg-amber-100'
                          : 'text-emerald-700 bg-emerald-50 hover:bg-emerald-100'
                      }`}
                    >
                      {c.active ? 'Pause' : 'Activate'}
                    </button>
                    <button
                      onClick={() => setRemoving(c)}
                      className="p-1.5 rounded-lg text-stone-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                      title="Delete code"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardBody>
      </Card>

      <ConfirmDialog
        open={!!removing}
        title="Delete discount code?"
        message={`"${removing?.code}" will stop working immediately for new orders.`}
        confirmLabel="Delete code"
        onConfirm={() => {
          update({
            discountCodes: settings.discountCodes.filter((c) => c.code !== removing.code),
          })
          toast.success('Code deleted')
        }}
        onClose={() => setRemoving(null)}
      />
    </div>
  )
}