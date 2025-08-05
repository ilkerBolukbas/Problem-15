import { useState } from 'react'

// Kullanıcının kart detaylarını ve fatura adresini görüntülemesine ve düzenlemesine olanak sağlıyoruz.
// Görevler:
// 1. Fatura adresini (ülke ve posta kodu) güncellemeyi mümkün kılın. 
//    - Kullanıcı fatura adresinde değişiklik yaptığında, "card" state'i uygun şekilde güncellenmelidir.
//    - Mevcut kart bilgileri (numara, son kullanım tarihi ve CVC) bozulmadan kalmalıdır.
// 2. Ülke ve posta kodu alanlarının varsayılan değerleri mevcut state bilgilerine dayanmalıdır. 
// 3. Kullanıcı fatura adresini değiştirdiğinde  görsel geri bildirim alın (başarı mesajı veya 
// güncellemenin yapıldığını belirten bir işaret).
// 4. Kullanıcı postal kodu alanına geçersiz bir değer (yalnızca harfler gibi) girdiğinde hata mesajı 
// gösterin.

// Bonus:
// - Kullanıcı posta kodu alanını düzenlerken, postal kodun belirli bir formatta olmasını sağlamak 
// için gerçek zamanlı doğrulama ekleyin (yalnızca sayılar kabul edilir gibi).
// - Kullanıcı ülke seçimini değiştirdiğinde postal kodu alanı otomatik olarak temizlensin.
// - Kart bilgileri (numara, tarih, CVC) yalnızca okunabilir ancak görsel olarak düzenlenebilir gibi
//  görünsün (örneğin, üstüne tıklayınca seçilebilir metin kutusu gibi).

// Tailwind ile ilgili istekler:
// 1. Fatura adresi bölümü için daha belirgin çerçeve veya arka plan stili ekleyin (örneğin hafif 
// gölge, arka plan rengi veya kenar çizgisi).
// 2. Kullanıcı giriş alanına tıkladığında (focus durumu), alanın kenar rengini ve arka plan rengini 
// değiştirerek daha fazla görsel geri bildirim sağlayın.
// 3. Ülke seçim kutusunda aktif seçenek (hover veya seçili durum) için daha fazla vurgu ekleyin 
// (örneğin farklı bir arka plan rengi veya metin rengi).
// 4. Hata mesajlarını göstermek için Tailwind'in uyarı renklerinden yararlanın (örneğin kırmızı 
// metin ve simgeler).

export default function CardDetails() {
  const [card, setCard] = useState({
    number: '4242424242424242',
    expiration: '04/26',
    cvc: '424',
    country: 'Türkiye',
    postalCode: '42424',
  })

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [touched, setTouched] = useState(false)

  const handleCountryChange = (e) => {
    const newCountry = e.target.value
    setCard((prev) => ({
      ...prev,
      country: newCountry,
      postalCode: '', // ülke değişince posta kodunu temizle
    }))
    setSuccess('Ülke güncellendi.')
    setError('')
  }

  const handlePostalCodeChange = (e) => {
    const value = e.target.value
    setTouched(true)

    // Sadece sayılar olsun
    const isValid = /^[0-9]*$/.test(value)
    if (!isValid) {
      setError('Posta kodu sadece sayılardan oluşmalıdır.')
      setSuccess('')
    } else {
      setError('')
      setCard((prev) => ({
        ...prev,
        postalCode: value,
      }))
      setSuccess('Posta kodu güncellendi.')
    }
  }

  return (
    <div className='py-4 max-w-sm mx-auto'>
      <fieldset>
        <legend className='block text-sm font-medium leading-6 text-gray-900'>
          Kart Detayları
        </legend>
        <div className='mt-2 -space-y-px rounded-md bg-white shadow-sm'>
          <div
            className='px-2 select-text relative block w-full rounded-none rounded-t-md border-0 bg-gray-50 py-1.5 text-gray-600 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 sm:text-sm sm:leading-6 cursor-text'
          >
            {card.number}
          </div>
          <div className='flex -space-x-px'>
            <div className='w-1/2 min-w-0 flex-1'>
              <div
                className='px-2 select-text relative block w-full rounded-none border-0 bg-gray-50 py-1.5 text-gray-600 ring-1 ring-inset ring-gray-300 sm:text-sm sm:leading-6 cursor-text'
              >
                {card.expiration}
              </div>
            </div>
            <div className='min-w-0 flex-1'>
              <div
                className='px-2 select-text relative block w-full rounded-none border-0 bg-gray-50 py-1.5 text-gray-600 ring-1 ring-inset ring-gray-300 sm:text-sm sm:leading-6 cursor-text'
              >
                {card.cvc}
              </div>
            </div>
          </div>
        </div>
      </fieldset>

      <fieldset className='mt-6 bg-gray-50 border border-gray-200 p-4 rounded-md shadow-sm'>
        <legend className='block text-sm font-medium leading-6 text-gray-900 mb-2'>
          Fatura adresi
        </legend>
        <div className='-space-y-px rounded-md'>
          <div>
            <label htmlFor='country' className='sr-only'>
              Ülke
            </label>
            <select
              id='country'
              name='country'
              value={card.country}
              onChange={handleCountryChange}
              className='relative block w-full rounded-none rounded-t-md border-0 bg-white py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 focus:z-10 focus:ring-2 focus:ring-inset focus:ring-indigo-600 hover:bg-indigo-50 hover:text-indigo-700 sm:text-sm sm:leading-6 px-1'
            >
              <option>İtalya</option>
              <option>Türkiye</option>
              <option>Meksika</option>
            </select>
          </div>

          <div>
            <label htmlFor='postal-code' className='sr-only'>
              ZIP / Posta kodu
            </label>
            <input
              type='text'
              name='postal-code'
              id='postal-code'
              value={card.postalCode}
              onChange={handlePostalCodeChange}
              className={`px-2 relative block w-full rounded-none rounded-b-md border-0 py-1.5 text-gray-900 ring-1 ring-inset ${
                error ? 'ring-red-500' : 'ring-gray-300'
              } focus:z-10 focus:ring-2 focus:ring-inset ${
                error ? 'focus:ring-red-500 bg-red-50' : 'focus:ring-indigo-600 bg-white'
              } sm:text-sm sm:leading-6`}
              placeholder='ZIP / Posta kodu'
            />
          </div>
        </div>

        {error && (
          <p className='text-sm text-red-600 mt-2'>
            ⚠️ {error}
          </p>
        )}

        {success && !error && touched && (
          <p className='text-sm text-green-600 mt-2'>
            ✅ {success}
          </p>
        )}
      </fieldset>
    </div>
  )
}
