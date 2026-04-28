const buildApp = require("../../main/app");

describe("Soal 1 - WhatsApp Message Parser API", () => {
  let app;

  beforeAll(async () => {
    app = buildApp();
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  it("should parse whatsapp message case 1", async () => {
    const payload = {
      text: `*Dear Team Transporter*
*Remind Order*
*Planning Loading*
*Rabu, 23 Oktober 2024*
*Origin KCS Karawang*
Csa Cikupa + Rajeg 45 Cbm 1 Unit (Gudang Bayur)
Tuj Pekalongan 46 Cbm *2 Unit*
Csa Rajeg 47 Cbm 1 Unit
_*Pastikan Driver memakai (Sepatu Safety, Berpkaian rapi, tanda pengenal,Helm & Safety Vest)*_
*Terima kasih*`,
    };

    const response = await app.inject({
      method: "POST",
      url: "/api/soal1/parse",
      payload,
    });

    expect(response.statusCode).toBe(200);

    const body = JSON.parse(response.payload);

    expect(body.message).toBe("success");

    expect(body.data).toEqual({
      date: "2024-10-23",
      origin: "KCS Karawang",
      items: [
        {
          destinations: ["Csa Cikupa", "Rajeg"],
          volumeCbm: 45,
          unitCount: 1,
          poDate: null,
          notes: "(Gudang Bayur)",
        },
        {
          destinations: ["Tuj Pekalongan"],
          volumeCbm: 46,
          unitCount: 2,
          poDate: null,
          notes: null,
        },
        {
          destinations: ["Csa Rajeg"],
          volumeCbm: 47,
          unitCount: 1,
          poDate: null,
          notes: null,
        },
      ],
      safetyNote:
        "Pastikan Driver memakai (Sepatu Safety, Berpkaian rapi, tanda pengenal,Helm & Safety Vest)",
    });
  });

  it("should parse whatsapp message case 2", async () => {
    const payload = {
      text: `*Dear Team Transporter*
  *Order Baru*
  *Planning Loading*
  *Senin, 28 Oktober 2024*
  *Origin KCS Karawang*
  Sample Koneksi Benoa 2 Cbm 1 Unit
  Sample Shopee Logos 17 Cbm 1 Unit
  TSM Purwakarta+Dlj Karawang 10 Cbm 1 Unit
  TSM Indramayu 38 Cbm 1 Unit
  _*Pastikan Driver memakai (Sepatu Safety, Berpkaian rapi, tanda pengenal,Helm & Safety Vest)*_
  *Terima kasih*`,
    };

    const response = await app.inject({
      method: "POST",
      url: "/api/soal1/parse",
      payload,
    });

    expect(response.statusCode).toBe(200);

    const body = JSON.parse(response.payload);

    expect(body.message).toBe("success");

    expect(body.data).toEqual({
      date: "2024-10-28",
      origin: "KCS Karawang",
      items: [
        {
          destinations: ["Sample Koneksi Benoa"],
          volumeCbm: 2,
          unitCount: 1,
          poDate: null,
          notes: null,
        },
        {
          destinations: ["Sample Shopee Logos"],
          volumeCbm: 17,
          unitCount: 1,
          poDate: null,
          notes: null,
        },
        {
          destinations: ["TSM Purwakarta", "Dlj Karawang"],
          volumeCbm: 10,
          unitCount: 1,
          poDate: null,
          notes: null,
        },
        {
          destinations: ["TSM Indramayu"],
          volumeCbm: 38,
          unitCount: 1,
          poDate: null,
          notes: null,
        },
      ],
      safetyNote:
        "Pastikan Driver memakai (Sepatu Safety, Berpkaian rapi, tanda pengenal,Helm & Safety Vest)",
    });
  });

  it("should parse whatsapp message case 3", async () => {
    const payload = {
      text: `*Dear Team Transporter*
  *Remind Order*
  *Planning Loading*
  *Kamis, 20 Feb 2025*
  *Origin KCS Karawang*
  *Csa Cengkareng 47 Cbm *4 Unit* *Urgent*
  *CSA Cipondoh 46 cbm 2 unit*
  *Csa Cikupa 43 Cbm 1 Unit*
  *Csa Cijantung 46 Cbm 3 Unit*
  *Csa Cijantung 21 Cbm 1 Unit*
  *Csa Cikupa 23 Cbm 1 Unit*
  *Csa Cikup 38 Cbm 1 Unit*
  *Csa Rajeg + Cipondoh 46 Cbm 1 Unit* *(Gudang Bayur)*
  *Csa Cijantung + Cakung 48 Cbm 1 Unit *(Gudang Bayur)*
  *UDN Jatibening 48 Cbm *4 Unit* *Urgent Bongkar Besok*
  *Udn Jatibening + Udn Jababeka 47 Cbm 1 Unit *Urgent*
  *Udn Cinangka 48 Cbm 1 Unit*
  *Udn Daanmogot 24 Cbm 1 Unit*
  Tuj Yogyakarta + Udn Purwokerto 42 Cbm 1 Unit.
  TUJ Purwodadi+TUJ Salatiga 49 Cbm *2 Unit *Urgent*
  Tuj Pati + Tuj Kendal 49 Cbm 1 Unit
  Tuj Pekalongan 48 Cbm 1 Unit
  MHS Bogor 16 Cbm 1 Unit
  Tuj Yogyakarta 16 Cbm 1 Unit
  Udn Madiun + Ponorogo 34 Cbm 1 Unit
  Wahana Surakarta + Tuj Magelang 38 Cbm 1 Unit
  TSM Tasikmalaya 48 Cbm 1 Unit
  Jembatan Lombok + Jayatama Lombok 45 Cbm 1 Unit
  RDA Cianjur + Sukabumi 46 Cbm 1 Unit
  TSm Subang 15 Cbm 1 Unit
  Rda Sumedang 18 Cbm *2 Unit*
  Tuj Tegal + Tuj Pekalongan 18 Cbm 1 Unit
  Tsm Tasikmalaya 29 Cbm *2 Unit*
  _*Pastikan Driver memakai (Sepatu Safety, Berpkaian rapi, tanda pengenal,Helm & Safety Vest)*_
  *Terima Kasih*`,
    };

    const response = await app.inject({
      method: "POST",
      url: "/api/soal1/parse",
      payload,
    });

    expect(response.statusCode).toBe(200);

    const body = JSON.parse(response.payload);

    expect(body.message).toBe("success");

    expect(body.data.date).toBe("2025-02-20");
    expect(body.data.origin).toBe("KCS Karawang");
    expect(body.data.items.length).toBe(28);
    expect(body.data.safetyNote).toBe(
      "Pastikan Driver memakai (Sepatu Safety, Berpkaian rapi, tanda pengenal,Helm & Safety Vest)"
    );
  });

  it("should parse whatsapp message case 4", async () => {
    const payload = {
      text: `*Dear Team Transporter*
  *Order Baru*
  *Planning Loading*
  *Selasa, 08 Oktober 2024*
  *Origin KCS Karawang*
  TSJ Lumajang + Udn ponorogo 35 Cbm 1 Unit
  Udn Banywangi 36 Cbm 1 Unit
  Lotte Pasar Rebo 1 Cbm 1 Unit *PO 11 Okt 2024*
  Lotte Meruya 1 Cbm 1 unit *PO 11 Okt 2024*
  Duta Intidaya 8 Cbm 1 Unit *PO 11 Okt 2024*
  _*Pastikan Driver memakai (Sepatu Safety, Berpkaian rapi, tanda pengenal,Helm & Safety Vest)*_
  *Terima kasih*`,
    };

    const response = await app.inject({
      method: "POST",
      url: "/api/soal1/parse",
      payload,
    });

    expect(response.statusCode).toBe(200);

    const body = JSON.parse(response.payload);

    expect(body.message).toBe("success");

    expect(body.data).toEqual({
      date: "2024-10-08",
      origin: "KCS Karawang",
      items: [
        {
          destinations: ["TSJ Lumajang", "Udn ponorogo"],
          volumeCbm: 35,
          unitCount: 1,
          poDate: null,
          notes: null,
        },
        {
          destinations: ["Udn Banywangi"],
          volumeCbm: 36,
          unitCount: 1,
          poDate: null,
          notes: null,
        },
        {
          destinations: ["Lotte Pasar Rebo"],
          volumeCbm: 1,
          unitCount: 1,
          poDate: "2024-10-11",
          notes: null,
        },
        {
          destinations: ["Lotte Meruya"],
          volumeCbm: 1,
          unitCount: 1,
          poDate: "2024-10-11",
          notes: null,
        },
        {
          destinations: ["Duta Intidaya"],
          volumeCbm: 8,
          unitCount: 1,
          poDate: "2024-10-11",
          notes: null,
        },
      ],
      safetyNote:
        "Pastikan Driver memakai (Sepatu Safety, Berpkaian rapi, tanda pengenal,Helm & Safety Vest)",
    });
  });

  it("should return 400 if text is missing", async () => {
    const response = await app.inject({
      method: "POST",
      url: "/api/soal1/parse",
      payload: {},
    });

    expect(response.statusCode).toBe(400);

    const body = JSON.parse(response.payload);

    expect(body.message).toBe("text is required");
  });
});